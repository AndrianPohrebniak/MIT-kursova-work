import { TVMAZE_TIMEOUT_MS, TVMAZE_URL } from '../constants/tvmaze.js';
import type { Show, TvmazeShow } from '../types/show.js';
import type { TvmazeShowDetails } from '../types/showDetails.js';
import { toShow } from '../utils/toShow.js';
import { toShowDetails } from '../utils/toShowDetails.js';

export async function searchShows(query: string): Promise<Show[]> {
  const url = `${TVMAZE_URL}/search/shows?${new URLSearchParams({ q: query })}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(TVMAZE_TIMEOUT_MS) });
  if (!response.ok) throw new Error(`TVMaze responded with ${response.status}`);

  const results = (await response.json()) as { show: TvmazeShow }[];
  return results.map(({ show }) => toShow(show));
}

// Returns undefined when TVMaze has no show with this id.
export async function getShow(id: number): Promise<Show | undefined> {
  const response = await fetch(`${TVMAZE_URL}/shows/${id}`, {
    signal: AbortSignal.timeout(TVMAZE_TIMEOUT_MS),
  });
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`TVMaze responded with ${response.status}`);

  return toShow((await response.json()) as TvmazeShow);
}

// Returns undefined when TVMaze has no show with this id.
export async function getShowDetails(id: number) {
  const response = await fetch(`${TVMAZE_URL}/shows/${id}?embed=cast`, {
    signal: AbortSignal.timeout(TVMAZE_TIMEOUT_MS),
  });
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`TVMaze responded with ${response.status}`);

  return toShowDetails((await response.json()) as TvmazeShowDetails);
}
