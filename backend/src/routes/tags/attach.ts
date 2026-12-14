import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { findMyShow } from '../../lib/myShows/get.js';
import { attachTag } from '../../lib/tags/attach.js';
import { findTag } from '../../lib/tags/get.js';

export const attachTagHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const myShow = findMyShow(db, res.locals.apiKeyId, Number(req.params.id));
    const tag = findTag(db, res.locals.apiKeyId, Number(req.params.tagId));
    if (!myShow || !tag) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    attachTag(db, myShow.id, tag.id);
    res.json(findMyShow(db, res.locals.apiKeyId, myShow.id));
  };
