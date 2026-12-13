import express from 'express';
import { ERRORS } from './constants/error.js';
import type { Db } from './db.js';
import { requireApiKey } from './middleware/apiKey.js';
import { serviceRouter } from './routes/service.js';

export function createApp(db: Db) {
  const app = express();
  app.disable('x-powered-by');

  app.use(serviceRouter);
  app.use(requireApiKey(db)); // everything below needs a key

  app.use((req, res) => {
    res.status(404).json({ error: ERRORS.NOT_FOUND });
  });

  return app;
}
