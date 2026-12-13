import { fileURLToPath } from 'node:url';

export const config = {
  port: Number(process.env.PORT) || 4000,
  allowedOrigin: process.env.ALLOWED_ORIGIN || 'http://localhost:3000',
  // Works both from src/ (dev) and dist/ (production).
  dbPath: process.env.DB_PATH || fileURLToPath(new URL('../data/app.db', import.meta.url)),
};
