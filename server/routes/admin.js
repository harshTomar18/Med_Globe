import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Admin from '../models/Admin.js';
import Consultation from '../models/Consultation.js';
import { requireAdmin, signAdminToken, verifyPassword } from '../utils/auth.js';
import {
  deleteFallbackConsultation,
  readFallbackConsultations,
  updateFallbackConsultation,
  writeFallbackConsultations,
} from '../utils/fallbackStore.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '..', 'uploads', 'medglobe');

// POST /api/medglobe/admin/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const admin = await Admin.findOne({ email: String(email).trim().toLowerCase() });
    if (!admin || !verifyPassword(String(password), admin.passwordHash)) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = signAdminToken(admin);
    return res.json({
      success: true,
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    });
  } catch (err) {
    console.error('[MedGlobe API] Admin login error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Unable to sign in right now.',
    });
  }
});

// GET /api/medglobe/admin/me
router.get('/me', requireAdmin, (req, res) => {
  return res.json({
    success: true,
    admin: req.admin,
  });
});

// GET /api/medglobe/admin/consultations
router.get('/consultations', requireAdmin, async (req, res) => {
  try {
    const { status, q } = req.query;

    // Auto-sync any fallback records into MongoDB when DB is healthy
    const pendingFallback = readFallbackConsultations();
    let remainingFallback = pendingFallback;
    if (pendingFallback.length > 0) {
      remainingFallback = [];
      for (const item of pendingFallback) {
        try {
          await Consultation.create({
            fullName: item.fullName,
            email: item.email,
            phone: item.phone || '',
            subject: item.subject || '',
            requirements: item.requirements || '',
            attachmentName: item.attachmentName || '',
            attachmentPath: item.attachmentPath || '',
            status: item.status || 'new',
          });
        } catch {
          remainingFallback.push(item);
        }
      }
      if (remainingFallback.length !== pendingFallback.length) {
        writeFallbackConsultations(remainingFallback);
      }
    }

    const filter = {};
    if (status && ['new', 'contacted', 'resolved'].includes(String(status))) {
      if (status === 'new') {
        filter.$or = [{ status: 'new' }, { status: { $exists: false } }];
      } else {
        filter.status = String(status);
      }
    }

    const queryStr = q ? String(q).trim() : '';
    if (queryStr) {
      const regex = new RegExp(queryStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      const searchCond = [
        { fullName: regex },
        { email: regex },
        { phone: regex },
        { subject: regex },
        { requirements: regex },
      ];
      if (filter.$or) {
        filter.$and = [{ $or: filter.$or }, { $or: searchCond }];
        delete filter.$or;
      } else {
        filter.$or = searchCond;
      }
    }

    let dbConsultations = [];
    let dbTotal = 0;
    let dbContacted = 0;
    let dbResolved = 0;

    try {
      [dbConsultations, dbTotal, dbContacted, dbResolved] = await Promise.all([
        Consultation.find(filter).sort({ createdAt: -1 }).lean(),
        Consultation.countDocuments(),
        Consultation.countDocuments({ status: 'contacted' }),
        Consultation.countDocuments({ status: 'resolved' }),
      ]);
    } catch (dbErr) {
      console.error('[MedGlobe API] MongoDB read failed, serving fallback records:', dbErr.message);
    }

    const filteredFallback = remainingFallback.filter((item) => {
      const st = item.status || 'new';
      if (status && ['new', 'contacted', 'resolved'].includes(String(status)) && st !== status) {
        return false;
      }
      if (queryStr) {
        const needle = queryStr.toLowerCase();
        return [item.fullName, item.email, item.phone, item.subject, item.requirements]
          .some((val) => String(val || '').toLowerCase().includes(needle));
      }
      return true;
    });

    const merged = [...filteredFallback, ...dbConsultations]
      .map((item) => ({
        ...item,
        status: item.status || 'new',
      }))
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

    const fbContacted = remainingFallback.filter((i) => i.status === 'contacted').length;
    const fbResolved = remainingFallback.filter((i) => i.status === 'resolved').length;
    const total = dbTotal + remainingFallback.length;
    const contactedCount = dbContacted + fbContacted;
    const resolvedCount = dbResolved + fbResolved;

    return res.json({
      success: true,
      consultations: merged,
      counts: {
        total,
        new: Math.max(0, total - contactedCount - resolvedCount),
        contacted: contactedCount,
        resolved: resolvedCount,
      },
    });
  } catch (err) {
    console.error('[MedGlobe API] List consultations error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to load consultation submissions.',
    });
  }
});

// PATCH /api/medglobe/admin/consultations/:id
router.patch('/consultations/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body || {};
    if (!['new', 'contacted', 'resolved'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Allowed values: new, contacted, resolved.',
      });
    }

    if (String(req.params.id).startsWith('fb_')) {
      const updatedFb = updateFallbackConsultation(req.params.id, { status });
      if (!updatedFb) {
        return res.status(404).json({
          success: false,
          message: 'Consultation submission not found.',
        });
      }
      return res.json({ success: true, consultation: updatedFb });
    }

    const updated = await Consultation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Consultation submission not found.',
      });
    }

    return res.json({
      success: true,
      consultation: { ...updated, status: updated.status || 'new' },
    });
  } catch (err) {
    console.error('[MedGlobe API] Update consultation error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to update consultation status.',
    });
  }
});

// DELETE /api/medglobe/admin/consultations/:id
router.delete('/consultations/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = String(req.params.id).startsWith('fb_')
      ? deleteFallbackConsultation(req.params.id)
      : await Consultation.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Consultation submission not found.',
      });
    }

    if (deleted.attachmentPath) {
      const safeFile = path.basename(deleted.attachmentPath);
      const fullPath = path.join(uploadDir, safeFile);
      if (fs.existsSync(fullPath)) {
        fs.unlink(fullPath, () => {});
      }
    }

    return res.json({
      success: true,
      message: 'Consultation submission deleted.',
    });
  } catch (err) {
    console.error('[MedGlobe API] Delete consultation error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete consultation submission.',
    });
  }
});

// GET /api/medglobe/admin/consultations/:id/attachment
router.get('/consultations/:id/attachment', requireAdmin, async (req, res) => {
  try {
    const record = String(req.params.id).startsWith('fb_')
      ? readFallbackConsultations().find((item) => item._id === req.params.id)
      : await Consultation.findById(req.params.id).lean();
    if (!record || !record.attachmentPath) {
      return res.status(404).json({
        success: false,
        message: 'Attachment not found.',
      });
    }

    const safeFile = path.basename(record.attachmentPath);
    const fullPath = path.join(uploadDir, safeFile);
    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({
        success: false,
        message: 'Attachment file is missing on disk.',
      });
    }

    return res.download(fullPath, record.attachmentName || safeFile);
  } catch (err) {
    console.error('[MedGlobe API] Download attachment error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to download attachment.',
    });
  }
});

export default router;
