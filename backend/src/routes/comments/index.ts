import { Router } from 'express';
import type { Db } from '../../lib/db.js';
import { deleteCommentHandler } from './delete.js';

// Listing and creating live under /shows/:id/comments.
export function commentsRouter(db: Db): Router {
  const router = Router();

  router.delete('/:commentId', deleteCommentHandler(db));

  return router;
}
