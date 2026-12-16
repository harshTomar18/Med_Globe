import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Admin from '../models/Admin.js';
import { hashPassword } from '../utils/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medglobe_hcs_db';
const ADMIN_EMAIL = (process.argv[2] || process.env.ADMIN_EMAIL || 'admin@medglobehcs.com').trim().toLowerCase();
const ADMIN_PASSWORD = process.argv[3] || process.env.ADMIN_PASSWORD || 'MedGlobe@2026';
const ADMIN_NAME = process.argv[4] || process.env.ADMIN_NAME || 'MedGlobe Admin';

async function seedAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('[MedGlobe Seed] Connected to MongoDB');

    const passwordHash = hashPassword(ADMIN_PASSWORD);
    const existing = await Admin.findOne({ email: ADMIN_EMAIL });

    if (existing) {
      existing.name = ADMIN_NAME;
      existing.passwordHash = passwordHash;
      await existing.save();
      console.log(`[MedGlobe Seed] Updated existing admin account: ${ADMIN_EMAIL}`);
    } else {
      await Admin.create({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        passwordHash,
        role: 'superadmin',
      });
      console.log(`[MedGlobe Seed] Created admin account: ${ADMIN_EMAIL}`);
    }

    if (!process.env.ADMIN_PASSWORD && !process.argv[3]) {
      console.warn('[MedGlobe Seed] Using default password "MedGlobe@2026". Set ADMIN_PASSWORD in .env for production!');
    }
  } catch (err) {
    console.error('[MedGlobe Seed] Failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedAdmin();
