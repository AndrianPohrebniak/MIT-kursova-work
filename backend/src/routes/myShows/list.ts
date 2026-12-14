import type { RequestHandler } from 'express';
import type { Db } from '../../lib/db.js';
import { listMyShows } from '../../lib/myShows/list.js';
import { parseListQuery } from '../../utils/parseListQuery.js';

export const listMyShowsHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const parsed = parseListQuery(req.query);
    if ('error' in parsed) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    res.json(listMyShows(db, res.locals.apiKeyId, parsed.filters));
  };
