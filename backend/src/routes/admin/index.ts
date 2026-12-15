import { Router } from 'express';
import type { Db } from '../../lib/db.js';
import { requireAdminKey } from '../../middleware/requireAdminKey.js';
import { listLogsHandler } from './logs.js';

export function adminRouter(db: Db, adminKey: string | undefined): Router {
  const router = Router();

  router.use(requireAdminKey(adminKey));
  router.get('/logs', listLogsHandler(db));

  return router;
}
