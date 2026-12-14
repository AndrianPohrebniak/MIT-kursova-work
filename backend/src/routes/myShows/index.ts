import express, { Router } from 'express';
import type { Db } from '../../lib/db.js';
import { createNoteHandler } from '../notes/create.js';
import { listNotesHandler } from '../notes/list.js';
import { attachTagHandler } from '../tags/attach.js';
import { detachTagHandler } from '../tags/detach.js';
import { createMyShowHandler } from './create.js';
import { deleteMyShowHandler } from './delete.js';
import { getMyShowHandler } from './get.js';
import { listMyShowsHandler } from './list.js';
import { updateMyShowHandler } from './update.js';

export function myShowsRouter(db: Db): Router {
  const router = Router();
  const json = express.json({ limit: '10kb' });

  router.get('/', listMyShowsHandler(db));
  router.post('/', json, createMyShowHandler(db));
  router.get('/:id', getMyShowHandler(db));
  router.patch('/:id', json, updateMyShowHandler(db));
  router.delete('/:id', deleteMyShowHandler(db));
  router.get('/:id/notes', listNotesHandler(db));
  router.post('/:id/notes', json, createNoteHandler(db));
  router.put('/:id/tags/:tagId', attachTagHandler(db));
  router.delete('/:id/tags/:tagId', detachTagHandler(db));

  return router;
}
