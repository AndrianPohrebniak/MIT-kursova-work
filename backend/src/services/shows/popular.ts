import { getShow } from '../../clients/tvmaze.js';
import { POPULAR_CACHE_MS, POPULAR_SHOW_IDS } from '../../constants/popular.js';
import { ERRORS } from '../../constants/error.js';
import type { Show } from '../../types/show.js';
import { AppError } from '../../utils/AppError.js';

let cache: { shows: Show[]; expiresAt: number } | undefined;

// Loads the list one show at a time (TVMaze allows about 20 requests per 10 seconds)
// and keeps it for an hour, so only the first request is slow.
export async function getPopularShows(): Promise<Show[]> {
  if (cache && Date.now() < cache.expiresAt) return cache.shows;

  const shows: Show[] = [];
  for (const id of POPULAR_SHOW_IDS) {
    try {
      const show = await getShow(id);
      if (show) shows.push(show);
    } catch (error) {
      console.error(error);
    }
  }
  if (shows.length === 0) throw new AppError(502, ERRORS.TVMAZE_UNAVAILABLE);

  // A partial list is shown but not kept, so the next request tries again.
  if (shows.length === POPULAR_SHOW_IDS.length) cache = { shows, expiresAt: Date.now() + POPULAR_CACHE_MS };
  return shows;
}
