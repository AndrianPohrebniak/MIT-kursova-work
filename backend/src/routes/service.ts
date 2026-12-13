import { Router } from 'express';
import { appVersion } from '../lib/version.js';

// Public endpoints: no API key required.
export const serviceRouter = Router();

serviceRouter.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

serviceRouter.get('/version', (req, res) => {
  res.json(appVersion);
});
