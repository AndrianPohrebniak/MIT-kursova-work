import { getImdbRating } from '../../clients/omdb.js';
import { getShowDetails } from '../../clients/tvmaze.js';
import { ERRORS } from '../../constants/error.js';
import type { ShowDetails } from '../../types/showDetails.js';
import { AppError } from '../../utils/AppError.js';
import { callTvmaze } from '../callTvmaze.js';

// TVMaze gives the show and the cast. IMDb rating is added when OMDb can provide it.
export async function loadShowDetails(tvmazeId: number): Promise<ShowDetails> {
  const show = await callTvmaze(() => getShowDetails(tvmazeId));
  if (!show) throw new AppError(404, ERRORS.SHOW_NOT_FOUND);

  const imdbRating = show.imdbId ? await getImdbRating(show.imdbId) : null;
  return { ...show, imdbRating };
}
