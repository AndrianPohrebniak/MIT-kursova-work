import express, { Router } from 'express';
import { ERRORS } from '../constants/error.js';
import type { Db } from '../lib/db.js';
import { deleteNote, updateNote } from '../lib/notes.js';
import { parseNoteText } from '../utils/parseNoteText.js';

export function notesRouter(db: Db): Router {
  const router = Router();

  router.patch('/:noteId', express.json({ limit: '10kb' }), (req, res) => {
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
  });

  router.delete('/:noteId', (req, res) => {
    if (!deleteNote(db, res.locals.apiKeyId, Number(req.params.noteId))) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    res.sendStatus(204);
  });

  return router;
}
