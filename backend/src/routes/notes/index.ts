import express, { Router } from 'express';
import type { Db } from '../../lib/db.js';
import { deleteNoteHandler } from './delete.js';
import { updateNoteHandler } from './update.js';

export function notesRouter(db: Db): Router {
  const router = Router();
  const json = express.json({ limit: '10kb' });

  router.patch('/:noteId', json, updateNoteHandler(db));
  router.delete('/:noteId', deleteNoteHandler(db));

  return router;
}
