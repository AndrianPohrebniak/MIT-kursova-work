import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { deleteNote } from '../../lib/notes/delete.js';

export const deleteNoteHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    if (!deleteNote(db, res.locals.apiKeyId, Number(req.params.noteId))) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    res.sendStatus(204);
  };
