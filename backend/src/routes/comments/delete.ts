import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import { deleteComment } from '../../lib/comments/delete.js';
import type { Db } from '../../lib/db.js';

export const deleteCommentHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    if (!deleteComment(db, res.locals.apiKeyId, Number(req.params.commentId))) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    res.sendStatus(204);
  };
