import express, { Router } from 'express';
import type { Db } from '../../lib/db.js';
import { createCommentHandler } from '../comments/create.js';
import { listCommentsHandler } from '../comments/list.js';
import { getShowHandler } from './get.js';
import { popularShowsHandler } from './popular.js';
import { searchShowsHandler } from './search.js';

export function showsRouter(db: Db): Router {
  const router = Router();
  const json = express.json({ limit: '10kb' });

  router.get('/popular', popularShowsHandler);
  router.get('/search', searchShowsHandler);
  router.get('/:id', getShowHandler);
  router.get('/:id/comments', listCommentsHandler(db));
  router.post('/:id/comments', json, createCommentHandler(db));

  return router;
}
