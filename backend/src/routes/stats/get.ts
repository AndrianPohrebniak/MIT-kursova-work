import type { RequestHandler } from 'express';
import type { Db } from '../../lib/db.js';
import { getStats } from '../../lib/stats/get.js';

export const getStatsHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    res.json(getStats(db, res.locals.apiKeyId));
  };
