import type { RequestHandler } from 'express';

// One line per request: when, who, what, result. The API key itself is never logged.
export const requestLogger: RequestHandler = (req, res, next) => {
  const startedAt = Date.now();

  res.on('finish', () => {
    const who = res.locals.apiKeyId ? `${res.locals.apiKeyId}:${res.locals.apiKeyName}` : '-';
    console.log(
      `${new Date(startedAt).toISOString()} key=${who} ${req.method} ${req.originalUrl} ` +
        `${res.statusCode} ${Date.now() - startedAt}ms`,
    );
  });

  next();
};
