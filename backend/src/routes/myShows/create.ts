import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { addMyShow } from '../../lib/myShows/create.js';
import { savePoster } from '../../lib/myShows/savePoster.js';
import { getShow } from '../../services/tvmaze.js';
import { isShowStatus } from '../../utils/isShowStatus.js';

export const createMyShowHandler =
  (db: Db): RequestHandler =>
  async (req, res) => {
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
  };
