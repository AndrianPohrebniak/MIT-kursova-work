import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import { MAX_QUERY_LENGTH } from '../../constants/limits.js';
import { findShows } from '../../services/shows/search.js';

export const searchShowsHandler: RequestHandler = async (req, res) => {
  const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!query || query.length > MAX_QUERY_LENGTH) {
    res.status(400).json({ error: ERRORS.INVALID_QUERY });
    return;
  }

  res.json(await findShows(query));
};
