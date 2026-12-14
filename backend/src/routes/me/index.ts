import express, { Router } from 'express';
import type { Db } from '../../lib/db.js';
import { getMeHandler } from './get.js';
import { updateMeHandler } from './update.js';

export function meRouter(db: Db): Router {
  const router = Router();
  const json = express.json({ limit: '10kb' });

  router.get('/', getMeHandler(db));
  router.patch('/', json, updateMeHandler(db));

  return router;
}
