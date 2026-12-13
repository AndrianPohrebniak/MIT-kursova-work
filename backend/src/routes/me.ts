import { Router } from 'express';
import type { Db } from '../lib/db.js';

export function meRouter(db: Db): Router {
  const router = Router();
  const findName = db.prepare<[number], { name: string }>('SELECT name FROM api_keys WHERE id = ?');

  router.get('/', (req, res) => {
    res.json(findName.get(res.locals.apiKeyId));
  });

  return router;
}
