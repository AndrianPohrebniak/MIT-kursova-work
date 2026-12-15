import { timingSafeEqual } from 'node:crypto';
import type { RequestHandler } from 'express';
import { ERRORS } from '../constants/error.js';
import { hashKey } from '../utils/hashKey.js';

// The admin key is a separate secret from the API keys. Without ADMIN_KEY the admin part is off.
export function requireAdminKey(adminKey: string | undefined): RequestHandler {
  const expected = adminKey ? Buffer.from(hashKey(adminKey)) : undefined;

  return (req, res, next) => {
    if (!expected) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }

    const given = req.get('X-Admin-Key');
    // Both sides are hashes of the same length, and the compare takes the same time for any input.
    if (!given || !timingSafeEqual(Buffer.from(hashKey(given)), expected)) {
      res.status(401).json({ error: ERRORS.INVALID_ADMIN_KEY });
      return;
    }
    next();
  };
}
