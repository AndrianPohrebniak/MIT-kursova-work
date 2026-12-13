import { fileURLToPath } from 'node:url';
import express from 'express';
import { openDb } from './db.js';
import { serviceRouter } from './routes/service.js';

const PORT = Number(process.env.PORT) || 4000;
// Works both from src/ (dev) and dist/ (production).
const DB_PATH = process.env.DB_PATH || fileURLToPath(new URL('../data/app.db', import.meta.url));

openDb(DB_PATH);

const app = express();
app.disable('x-powered-by');
app.use(serviceRouter);

// Listen on localhost only: the public entry point is Nginx.
app.listen(PORT, '127.0.0.1', (error) => {
  if (error) throw error;
  console.log(`API listens on http://127.0.0.1:${PORT}`);
});
