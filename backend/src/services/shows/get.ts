import { getShow } from '../../clients/tvmaze.js';
import { ERRORS } from '../../constants/error.js';
import type { Show } from '../../types/show.js';
import { AppError } from '../../utils/AppError.js';
import { callTvmaze } from '../callTvmaze.js';

// The show must exist in TVMaze. Used by every action that stores something about a show.
export async function loadShow(tvmazeId: number): Promise<Show> {
  const show = await callTvmaze(() => getShow(tvmazeId));
  if (!show) throw new AppError(404, ERRORS.SHOW_NOT_FOUND);
  return show;
}
