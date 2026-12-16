import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fallbackDir = path.join(__dirname, '..', 'uploads', 'medglobe');
const fallbackFile = path.join(fallbackDir, 'fallback_consultations.json');

function ensureFile() {
  fs.mkdirSync(fallbackDir, { recursive: true });
  if (!fs.existsSync(fallbackFile)) {
    fs.writeFileSync(fallbackFile, '[]', 'utf8');
  }
}

export function readFallbackConsultations() {
  try {
    ensureFile();
    const raw = fs.readFileSync(fallbackFile, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeFallbackConsultations(items) {
  ensureFile();
  fs.writeFileSync(fallbackFile, JSON.stringify(items, null, 2), 'utf8');
}

export function addFallbackConsultation(data) {
  const items = readFallbackConsultations();
  const record = {
    _id: `fb_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
    fullName: data.fullName,
    email: data.email,
    phone: data.phone || '',
    subject: data.subject || '',
    requirements: data.requirements || '',
    attachmentName: data.attachmentName || '',
    attachmentPath: data.attachmentPath || '',
    status: 'new',
    source: 'fallback',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  items.unshift(record);
  writeFallbackConsultations(items);
  return record;
}

export function updateFallbackConsultation(id, updates) {
  const items = readFallbackConsultations();
  const idx = items.findIndex((item) => item._id === id);
  if (idx === -1) return null;
  items[idx] = {
    ...items[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  writeFallbackConsultations(items);
  return items[idx];
}

export function deleteFallbackConsultation(id) {
  const items = readFallbackConsultations();
  const idx = items.findIndex((item) => item._id === id);
  if (idx === -1) return null;
  const [removed] = items.splice(idx, 1);
  writeFallbackConsultations(items);
  return removed;
}
