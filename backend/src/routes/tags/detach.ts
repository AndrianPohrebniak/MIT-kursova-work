import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { findMyShow } from '../../lib/myShows/get.js';
import { detachTag } from '../../lib/tags/detach.js';

export const detachTagHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const myShow = findMyShow(db, res.locals.apiKeyId, Number(req.params.id));
    if (!myShow) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    detachTag(db, myShow.id, Number(req.params.tagId));
    res.json(findMyShow(db, res.locals.apiKeyId, myShow.id));
  };
