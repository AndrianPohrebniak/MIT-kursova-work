import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { addShowToList } from '../../services/myShows/addToList.js';
import { isPositiveInt } from '../../utils/isPositiveInt.js';
import { isShowStatus } from '../../utils/isShowStatus.js';

export const createMyShowHandler =
  (db: Db): RequestHandler =>
  async (req, res) => {
    const { tvmazeId, status = 'planned' } = req.body ?? {};
    if (!isPositiveInt(tvmazeId)) {
      res.status(400).json({ error: ERRORS.INVALID_TVMAZE_ID });
      return;
    }
    if (!isShowStatus(status)) {
      res.status(400).json({ error: ERRORS.INVALID_STATUS });
      return;
    }

    res.status(201).json(await addShowToList(db, res.locals.apiKeyId, tvmazeId, status));
  };
