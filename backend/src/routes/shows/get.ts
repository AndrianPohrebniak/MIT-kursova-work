import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import { loadShowDetails } from '../../services/shows/details.js';
import { isPositiveInt } from '../../utils/isPositiveInt.js';

export const getShowHandler: RequestHandler = async (req, res) => {
  const id = Number(req.params.id);
  if (!isPositiveInt(id)) {
    res.status(400).json({ error: ERRORS.INVALID_TVMAZE_ID });
    return;
  }

  res.json(await loadShowDetails(id));
};
