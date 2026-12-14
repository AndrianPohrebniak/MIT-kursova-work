import { Router } from 'express';
import { healthHandler } from './health.js';
import { versionHandler } from './version.js';

// Public endpoints: no API key required.
export const serviceRouter = Router();

serviceRouter.get('/health', healthHandler);
serviceRouter.get('/version', versionHandler);
