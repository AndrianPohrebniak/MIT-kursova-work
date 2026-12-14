import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { addTag } from '../../lib/tags/create.js';
import { parseTagName } from '../../utils/parseTagName.js';

export const createTagHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const name = parseTagName(req.body?.name);
    if (!name) {
      res.status(400).json({ error: ERRORS.INVALID_TAG_NAME });
      return;
    }

    const tag = addTag(db, res.locals.apiKeyId, name);
    if (!tag) {
      res.status(409).json({ error: ERRORS.TAG_EXISTS });
      return;
    }
    res.status(201).json(tag);
  };
