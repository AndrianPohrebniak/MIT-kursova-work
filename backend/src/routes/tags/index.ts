import express, { Router } from 'express';
import type { Db } from '../../lib/db.js';
import { createTagHandler } from './create.js';
import { deleteTagHandler } from './delete.js';
import { listTagsHandler } from './list.js';
import { updateTagHandler } from './update.js';

export function tagsRouter(db: Db): Router {
  const router = Router();
  const json = express.json({ limit: '10kb' });

  router.get('/', listTagsHandler(db));
  router.post('/', json, createTagHandler(db));
  router.patch('/:tagId', json, updateTagHandler(db));
  router.delete('/:tagId', deleteTagHandler(db));

  return router;
}
