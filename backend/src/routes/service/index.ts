import { Router } from 'express';
import { aboutHandler } from './about.js';
import { docsHandler } from './docs.js';
import { healthHandler } from './health.js';
import { openApiHandler } from './openapi.js';
import { versionHandler } from './version.js';

// Public endpoints: no API key required.
export const serviceRouter = Router();

serviceRouter.get('/health', healthHandler);
serviceRouter.get('/version', versionHandler);
serviceRouter.get('/docs', docsHandler);
serviceRouter.get('/openapi.json', openApiHandler);
serviceRouter.get('/about', aboutHandler);
