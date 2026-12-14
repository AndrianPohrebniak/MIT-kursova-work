import { Router } from 'express';
import type { Db } from '../../lib/db.js';
import { getStatsHandler } from './get.js';

export function statsRouter(db: Db): Router {
  const router = Router();

  router.get('/', getStatsHandler(db));

  return router;
}
