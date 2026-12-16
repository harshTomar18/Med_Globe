import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import consultationRoutes from './routes/consultation.js';
import adminRoutes from './routes/admin.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5250;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medglobe_hcs_db';

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Scoped API prefix so it never collides with other apps on Hostinger
app.use('/api/medglobe', consultationRoutes);
app.use('/api/medglobe/admin', adminRoutes);

// Optional static frontend serving when SERVE_FRONTEND=true
if (process.env.SERVE_FRONTEND === 'true') {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const distPath = path.join(__dirname, '..', 'dist');
  app.use(express.static(distPath));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('[MedGlobe API] Connected to MongoDB');
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`[MedGlobe API] Listening on 127.0.0.1:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('[MedGlobe API] MongoDB connection failed:', err.message);
    process.exit(1);
  });
