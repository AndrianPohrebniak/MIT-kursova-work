import { OMDB_TIMEOUT_MS, OMDB_URL } from '../constants/omdb.js';

// IMDb rating is optional: without a key or when OMDb fails, it is just hidden.
export async function getImdbRating(imdbId: string): Promise<number | null> {
  const apiKey = process.env.OMDB_API_KEY;
  if (!apiKey) return null;

  try {
    const url = `${OMDB_URL}?${new URLSearchParams({ apikey: apiKey, i: imdbId })}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(OMDB_TIMEOUT_MS) });
    const { imdbRating } = (await response.json()) as { imdbRating?: string };
    return Number(imdbRating) || null;
  } catch (error) {
    // Log the message only: the URL holds the key.
    console.error('OMDb request failed:', (error as Error).message);
    return null;
  }
}
