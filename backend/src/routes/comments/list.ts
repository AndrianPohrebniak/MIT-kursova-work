import type { RequestHandler } from 'express';
import type { Db } from '../../lib/db.js';
import { listComments } from '../../lib/comments/list.js';

export const listCommentsHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    res.json(listComments(db, res.locals.apiKeyId, Number(req.params.id)));
  };
