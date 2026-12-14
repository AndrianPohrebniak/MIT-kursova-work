import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { findMyShow } from '../../lib/myShows/get.js';
import { updateMyShow } from '../../lib/myShows/update.js';
import { isRating } from '../../utils/isRating.js';
import { isShowStatus } from '../../utils/isShowStatus.js';

export const updateMyShowHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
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
  };
