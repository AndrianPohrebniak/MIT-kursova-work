import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { addMyShow } from '../../lib/myShows/create.js';
import { savePoster } from '../../lib/myShows/savePoster.js';
import type { MyShow, ShowStatus } from '../../types/myShow.js';
import { AppError } from '../../utils/AppError.js';
import { loadShow } from '../shows/get.js';

export async function addShowToList(
  db: Db,
  apiKeyId: number,
  tvmazeId: number,
  status: ShowStatus,
): Promise<MyShow> {
  // The title comes from TVMaze, not from the client.
  const show = await loadShow(tvmazeId);

  if (show.image) savePoster(db, tvmazeId, show.image);
  const myShow = addMyShow(db, apiKeyId, { tvmazeId, title: show.title, status });
  if (!myShow) throw new AppError(409, ERRORS.SHOW_ALREADY_ADDED);
  return myShow;
}
