import type { RequestHandler } from 'express';
import { ERRORS } from '../constants/error.js';
import { RATE_LIMIT_WINDOW_MS } from '../constants/limits.js';

// Fixed window counter per API key. Kept in memory: there is only one server process.
export function rateLimit(limit: number): RequestHandler {
  const windows = new Map<number, { count: number; resetAt: number }>();

  return (req, res, next) => {
    const now = Date.now();
    let current = windows.get(res.locals.apiKeyId);
    if (!current || now >= current.resetAt) {
      current = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
      windows.set(res.locals.apiKeyId, current);
    }
    current.count += 1;

    res.set('X-RateLimit-Limit', String(limit));
    res.set('X-RateLimit-Remaining', String(Math.max(limit - current.count, 0)));

    if (current.count > limit) {
      res.set('Retry-After', String(Math.ceil((current.resetAt - now) / 1000)));
      res.status(429).json({ error: ERRORS.TOO_MANY_REQUESTS });
      return;
    }
    next();
  };
}
