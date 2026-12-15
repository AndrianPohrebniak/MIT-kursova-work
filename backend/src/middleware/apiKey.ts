import type { RequestHandler } from 'express';
import { ERRORS } from '../constants/error.js';
import type { Db } from '../lib/db.js';
import { hashKey } from '../utils/hashKey.js';

export function requireApiKey(db: Db): RequestHandler {
  const findKey = db.prepare<[string], { id: number; name: string }>('SELECT id, name FROM api_keys WHERE key_hash = ?');

  return (req, res, next) => {
    const key = req.get('X-API-Key');
    const row = key ? findKey.get(hashKey(key)) : undefined;

    if (!row) {
      res.status(401).json({ error: ERRORS.INVALID_API_KEY });
      return;
    }
    res.locals.apiKeyId = row.id;
    res.locals.apiKeyName = row.name;
    next();
  };
}
