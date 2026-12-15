import type { RequestHandler } from 'express';
import { getPopularShows } from '../../services/shows/popular.js';

export const popularShowsHandler: RequestHandler = async (_req, res) => {
  res.json(await getPopularShows());
};
