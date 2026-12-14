import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { findMyShow } from '../../lib/myShows/get.js';
import { listNotes } from '../../lib/notes/list.js';

export const listNotesHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const myShow = findMyShow(db, res.locals.apiKeyId, Number(req.params.id));
    if (!myShow) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    res.json(listNotes(db, myShow.id));
  };
