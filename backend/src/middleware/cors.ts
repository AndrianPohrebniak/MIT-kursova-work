import type { RequestHandler } from 'express';

export function cors(allowedOrigin: string): RequestHandler {
  return (req, res, next) => {
    res.set('Access-Control-Allow-Origin', allowedOrigin);
    res.set('Vary', 'Origin');

    if (req.method !== 'OPTIONS') return next();

    // Preflight requests carry no API key.
    res.set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE');
    res.set('Access-Control-Allow-Headers', 'Content-Type, X-API-Key, X-Admin-Key');
    res.sendStatus(204);
  };
}
