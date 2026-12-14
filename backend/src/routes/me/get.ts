import type { RequestHandler } from 'express';
import type { Db } from '../../lib/db.js';
import { getProfile } from '../../lib/profiles/get.js';

export const getMeHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    res.json(getProfile(db, res.locals.apiKeyId));
  };
