import type { RequestHandler } from 'express';
import type { Db } from '../lib/db.js';
import { addRequestLog } from '../lib/requestLogs/create.js';

// One line per request: when, who, what, result. The API key itself is never logged.
// The same data goes to the database, so GET /admin/logs can show it.
export const requestLogger =
  (db: Db): RequestHandler =>
  (req, res, next) => {
    const startedAt = Date.now();

    res.on('finish', () => {
      const createdAt = new Date(startedAt).toISOString();
      const durationMs = Date.now() - startedAt;
      const apiKeyId: number | null = res.locals.apiKeyId ?? null;
      const keyName: string | null = res.locals.apiKeyName ?? null;
      const who = apiKeyId ? `${apiKeyId}:${keyName}` : '-';

      console.log(`${createdAt} key=${who} ${req.method} ${req.originalUrl} ${res.statusCode} ${durationMs}ms`);

      // A logging problem must never break a request.
      try {
        addRequestLog(db, {
          createdAt,
          apiKeyId,
          keyName,
          method: req.method,
          path: req.originalUrl.slice(0, 500),
          status: res.statusCode,
          durationMs,
        });
      } catch (error) {
        console.error(error);
      }
    });

    next();
  };
