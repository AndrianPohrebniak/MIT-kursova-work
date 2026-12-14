import type { RequestHandler } from 'express';
import type { Db } from '../../lib/db.js';
import { listTags } from '../../lib/tags/list.js';

export const listTagsHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    res.json(listTags(db, res.locals.apiKeyId));
  };
