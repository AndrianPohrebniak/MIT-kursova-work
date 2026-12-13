import type { RequestHandler } from 'express';
import { hashKey } from '../apiKeys.js';
import { ERRORS } from '../constants/error.js';
import type { Db } from '../db.js';

export function requireApiKey(db: Db): RequestHandler {
  const findKey = db.prepare<[string], { id: number }>('SELECT id FROM api_keys WHERE key_hash = ?');

  return (req, res, next) => {
    const key = req.get('X-API-Key');
    const row = key ? findKey.get(hashKey(key)) : undefined;

    if (!row) {
      res.status(401).json({ error: ERRORS.INVALID_API_KEY });
      return;
    }
    res.locals.apiKeyId = row.id;
    next();
  };
}
