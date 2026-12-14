import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { deleteMyShow } from '../../lib/myShows/delete.js';

export const deleteMyShowHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    if (!deleteMyShow(db, res.locals.apiKeyId, Number(req.params.id))) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    res.sendStatus(204);
  };
