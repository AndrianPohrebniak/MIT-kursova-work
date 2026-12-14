import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import { MAX_QUERY_LENGTH } from '../../constants/limits.js';
import { searchShows } from '../../services/tvmaze.js';

export const searchShowsHandler: RequestHandler = async (req, res) => {
  const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!query || query.length > MAX_QUERY_LENGTH) {
    res.status(400).json({ error: ERRORS.INVALID_QUERY });
    return;
  }

  try {
    res.json(await searchShows(query));
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: ERRORS.TVMAZE_UNAVAILABLE });
  }
};
