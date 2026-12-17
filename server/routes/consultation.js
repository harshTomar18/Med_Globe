import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Consultation from '../models/Consultation.js';
import { addFallbackConsultation } from '../utils/fallbackStore.js';
import { sendEnquiryNotification } from '../utils/mailer.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Isolated uploads directory for Med Globe only
const uploadDir = path.join(__dirname, '..', 'uploads', 'medglobe');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
});

// POST /api/medglobe/consultations
router.post('/consultations', upload.single('attachment'), async (req, res) => {
  try {
    const { fullName, email, phone, subject, requirements } = req.body;

    if (!fullName || !email) {
      return res.status(400).json({
        success: false,
        message: 'Full Name and Email are required.',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(String(email).trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (phone && !/^\d{10}$/.test(String(phone).trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit phone number.',
      });
    }

    const payload = {
      fullName,
      email,
      phone: phone || '',
      subject: subject || '',
      requirements: requirements || '',
      attachmentName: req.file ? req.file.originalname : '',
      attachmentPath: req.file ? req.file.filename : '',
    };

    try {
      const record = await Consultation.create(payload);
      sendEnquiryNotification(payload, req.file).catch((mailErr) => {
        console.error('[MedGlobe API] SMTP email notification failed:', mailErr.message);
      });
      return res.status(201).json({
        success: true,
        message: 'Appointment request submitted successfully.',
        id: record._id,
      });
    } catch (dbErr) {
      console.error('[MedGlobe API] MongoDB save failed, storing in fallback:', dbErr.message);
      const fallbackRecord = addFallbackConsultation(payload);
      sendEnquiryNotification(payload, req.file).catch((mailErr) => {
        console.error('[MedGlobe API] SMTP email notification failed:', mailErr.message);
      });
      return res.status(201).json({
        success: true,
        fallback: true,
        message: 'Appointment request submitted successfully.',
        id: fallbackRecord._id,
      });
    }
  } catch (err) {
    console.error('[MedGlobe API] Consultation error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Unable to save consultation request right now.',
    });
  }
});

// GET /api/medglobe/health
router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'medglobe-api',
  });
});

export default router;
