import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { deleteTag } from '../../lib/tags/delete.js';
import { findTag } from '../../lib/tags/get.js';

export const deleteTagHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const tag = findTag(db, res.locals.apiKeyId, Number(req.params.tagId));
    if (!tag) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    deleteTag(db, tag.id);
    res.sendStatus(204);
  };
