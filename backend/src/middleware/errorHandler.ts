import type { ErrorRequestHandler } from 'express';
import { ERRORS } from '../constants/error.js';
import { AppError } from '../utils/AppError.js';

// Keeps errors in JSON, for example a malformed request body.
export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  if (error instanceof AppError) {
    res.status(error.status).json({ error: error.message });
    return;
  }

  const status = error.status || 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: status === 500 ? ERRORS.INTERNAL : ERRORS.INVALID_BODY });
};
