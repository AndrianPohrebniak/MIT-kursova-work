import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { findTag } from '../../lib/tags/get.js';
import { renameTag } from '../../lib/tags/update.js';
import { parseTagName } from '../../utils/parseTagName.js';

export const updateTagHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const tag = findTag(db, res.locals.apiKeyId, Number(req.params.tagId));
    if (!tag) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    const name = parseTagName(req.body?.name);
    if (!name) {
      res.status(400).json({ error: ERRORS.INVALID_TAG_NAME });
      return;
    }

    const renamed = renameTag(db, tag.id, name);
    if (!renamed) {
      res.status(409).json({ error: ERRORS.TAG_EXISTS });
      return;
    }
    res.json(renamed);
  };
