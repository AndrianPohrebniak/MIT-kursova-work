import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { findMyShow } from '../../lib/myShows/get.js';
import { addNote } from '../../lib/notes/create.js';
import { parseNoteText } from '../../utils/parseNoteText.js';

export const createNoteHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const myShow = findMyShow(db, res.locals.apiKeyId, Number(req.params.id));
    if (!myShow) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }

    const text = parseNoteText(req.body?.text);
    if (!text) {
      res.status(400).json({ error: ERRORS.INVALID_NOTE });
      return;
    }
    res.status(201).json(addNote(db, myShow.id, text));
  };
