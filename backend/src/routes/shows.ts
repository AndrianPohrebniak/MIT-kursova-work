import { Router } from 'express';
import { ERRORS } from '../constants/error.js';
import { searchShows } from '../services/tvmaze.js';

const MAX_QUERY_LENGTH = 100;

export const showsRouter = Router();

showsRouter.get('/search', async (req, res) => {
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
});
