import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { saveProfile } from '../../lib/profiles/save.js';
import { parseProfile } from '../../utils/parseProfile.js';

export const updateMeHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const parsed = parseProfile(req.body);
    if ('error' in parsed) {
      res.status(400).json({ error: parsed.error ?? ERRORS.INVALID_BODY });
      return;
    }
    res.json(saveProfile(db, res.locals.apiKeyId, parsed.changes));
  };
