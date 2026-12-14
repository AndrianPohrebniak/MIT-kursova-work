import type { ErrorRequestHandler } from 'express';
import { ERRORS } from '../constants/error.js';

// Keeps errors in JSON, for example a malformed request body.
export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  const status = error.status || 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: status === 500 ? ERRORS.INTERNAL : ERRORS.INVALID_BODY });
};
