import { fileURLToPath } from 'node:url';
import { RATE_LIMIT_PER_MINUTE } from './constants/limits.js';

export const config = {
  port: Number(process.env.PORT) || 4000,
  // Docker sets 0.0.0.0, the published port is still bound to localhost on the server.
  host: process.env.HOST || '127.0.0.1',
  allowedOrigin: process.env.ALLOWED_ORIGIN || 'http://localhost:3000',
  // Optional. Without it the admin endpoints answer 404.
  adminKey: process.env.ADMIN_KEY || undefined,
  rateLimit: Number(process.env.RATE_LIMIT_PER_MINUTE) || RATE_LIMIT_PER_MINUTE,
  // Works both from src/ (dev) and dist/ (production).
  dbPath: process.env.DB_PATH || fileURLToPath(new URL('../data/app.db', import.meta.url)),
};
