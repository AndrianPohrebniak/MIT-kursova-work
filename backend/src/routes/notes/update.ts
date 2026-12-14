import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { updateNote } from '../../lib/notes/update.js';
import { parseNoteText } from '../../utils/parseNoteText.js';

export const updateNoteHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const text = parseNoteText(req.body?.text);
    if (!text) {
      res.status(400).json({ error: ERRORS.INVALID_NOTE });
      return;
    }

    const note = updateNote(db, res.locals.apiKeyId, Number(req.params.noteId), text);
    if (!note) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    res.json(note);
  };
