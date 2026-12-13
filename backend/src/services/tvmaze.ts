const TVMAZE_URL = 'https://api.tvmaze.com';
const TIMEOUT_MS = 5000;

type TvmazeShow = {
  id: number;
  name: string;
  premiered: string | null;
  status: string;
  genres: string[];
  image: { medium: string } | null;
};

export type Show = {
  tvmazeId: number;
  title: string;
  premiered: string | null;
  status: string;
  genres: string[];
  image: string | null;
};

const toShow = (show: TvmazeShow): Show => ({
  tvmazeId: show.id,
  title: show.name,
  premiered: show.premiered,
  status: show.status,
  genres: show.genres,
  image: show.image?.medium ?? null,
});

export async function searchShows(query: string): Promise<Show[]> {
  const url = `${TVMAZE_URL}/search/shows?${new URLSearchParams({ q: query })}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`TVMaze responded with ${response.status}`);

  const results = (await response.json()) as { show: TvmazeShow }[];
  return results.map(({ show }) => toShow(show));
}
