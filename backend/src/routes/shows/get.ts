import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import { getImdbRating } from '../../services/omdb.js';
import { getShowDetails } from '../../services/tvmaze.js';
import { isPositiveInt } from '../../utils/isPositiveInt.js';

export const getShowHandler: RequestHandler = async (req, res) => {
  const id = Number(req.params.id);
  if (!isPositiveInt(id)) {
    res.status(400).json({ error: ERRORS.INVALID_TVMAZE_ID });
    return;
  }

  let show;
  try {
    show = await getShowDetails(id);
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: ERRORS.TVMAZE_UNAVAILABLE });
    return;
  }
  if (!show) {
    res.status(404).json({ error: ERRORS.SHOW_NOT_FOUND });
    return;
  }

  const imdbRating = show.imdbId ? await getImdbRating(show.imdbId) : null;
  res.json({ ...show, imdbRating });
};
