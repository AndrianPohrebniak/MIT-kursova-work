import express, { Router } from 'express';
import { ERRORS } from '../constants/error.js';
import type { Db } from '../lib/db.js';
import {
  addMyShow,
  deleteMyShow,
  findMyShow,
  listMyShows,
  savePoster,
  updateMyShow,
} from '../lib/myShows.js';
import { addNote, listNotes } from '../lib/notes.js';
import { attachTag, detachTag, findTag } from '../lib/tags.js';
import { getShow } from '../services/tvmaze.js';
import { isRating } from '../utils/isRating.js';
import { isShowStatus } from '../utils/isShowStatus.js';
import { parseListQuery } from '../utils/parseListQuery.js';
import { parseNoteText } from '../utils/parseNoteText.js';

export function myShowsRouter(db: Db): Router {
  const router = Router();

  router.get('/', (req, res) => {
    const parsed = parseListQuery(req.query);
    if ('error' in parsed) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    res.json(listMyShows(db, res.locals.apiKeyId, parsed.filters));
  });

  router.post('/', express.json({ limit: '10kb' }), async (req, res) => {
    const { tvmazeId, status = 'planned' } = req.body ?? {};
    if (!Number.isSafeInteger(tvmazeId) || tvmazeId < 1) {
      res.status(400).json({ error: ERRORS.INVALID_TVMAZE_ID });
      return;
    }
    if (!isShowStatus(status)) {
      res.status(400).json({ error: ERRORS.INVALID_STATUS });
      return;
    }

    // The title comes from TVMaze, not from the client.
    let show;
    try {
      show = await getShow(tvmazeId);
    } catch (error) {
      console.error(error);
      res.status(502).json({ error: ERRORS.TVMAZE_UNAVAILABLE });
      return;
    }
    if (!show) {
      res.status(404).json({ error: ERRORS.SHOW_NOT_FOUND });
      return;
    }

    if (show.image) savePoster(db, tvmazeId, show.image);
    const myShow = addMyShow(db, res.locals.apiKeyId, { tvmazeId, title: show.title, status });
    if (!myShow) {
      res.status(409).json({ error: ERRORS.SHOW_ALREADY_ADDED });
      return;
    }
    res.status(201).json(myShow);
  });

  router.get('/:id', (req, res) => {
    const myShow = findMyShow(db, res.locals.apiKeyId, Number(req.params.id));
    if (!myShow) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    res.json(myShow);
  });

  router.patch('/:id', express.json({ limit: '10kb' }), (req, res) => {
    const myShow = findMyShow(db, res.locals.apiKeyId, Number(req.params.id));
    if (!myShow) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }

    const { status, rating } = req.body ?? {};
    if (status === undefined && rating === undefined) {
      res.status(400).json({ error: ERRORS.NOTHING_TO_UPDATE });
      return;
    }
    if (status !== undefined && !isShowStatus(status)) {
      res.status(400).json({ error: ERRORS.INVALID_STATUS });
      return;
    }
    if (rating !== undefined && !isRating(rating)) {
      res.status(400).json({ error: ERRORS.INVALID_RATING });
      return;
    }

    res.json(
      updateMyShow(db, res.locals.apiKeyId, {
        ...myShow,
        status: status ?? myShow.status,
        // null is a valid value: it clears the rating.
        rating: rating === undefined ? myShow.rating : rating,
      }),
    );
  });

  router.delete('/:id', (req, res) => {
    if (!deleteMyShow(db, res.locals.apiKeyId, Number(req.params.id))) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    res.sendStatus(204);
  });

  router.get('/:id/notes', (req, res) => {
    const myShow = findMyShow(db, res.locals.apiKeyId, Number(req.params.id));
    if (!myShow) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    res.json(listNotes(db, myShow.id));
  });

  router.post('/:id/notes', express.json({ limit: '10kb' }), (req, res) => {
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
  });

  router.put('/:id/tags/:tagId', (req, res) => {
    const myShow = findMyShow(db, res.locals.apiKeyId, Number(req.params.id));
    const tag = findTag(db, res.locals.apiKeyId, Number(req.params.tagId));
    if (!myShow || !tag) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    attachTag(db, myShow.id, tag.id);
    res.json(findMyShow(db, res.locals.apiKeyId, myShow.id));
  });

  router.delete('/:id/tags/:tagId', (req, res) => {
    const myShow = findMyShow(db, res.locals.apiKeyId, Number(req.params.id));
    if (!myShow) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    detachTag(db, myShow.id, Number(req.params.tagId));
    res.json(findMyShow(db, res.locals.apiKeyId, myShow.id));
  });

  return router;
}
