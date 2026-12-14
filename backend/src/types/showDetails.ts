import type { Show, TvmazeShow } from './show.js';

export type TvmazeShowDetails = TvmazeShow & {
  summary: string | null;
  language: string | null;
  averageRuntime: number | null;
  ended: string | null;
  officialSite: string | null;
  rating: { average: number | null };
  network: { name: string } | null;
  webChannel: { name: string } | null;
  externals: { imdb: string | null };
  _embedded: {
    cast: {
      person: { id: number; name: string; image: { medium: string } | null };
      character: { name: string };
    }[];
  };
};

export type CastMember = { id: number; name: string; character: string; image: string | null };

export type ShowDetails = Show & {
  summary: string;
  language: string | null;
  runtime: number | null;
  ended: string | null;
  officialSite: string | null;
  channel: string | null;
  tvmazeRating: number | null;
  imdbId: string | null;
  imdbRating: number | null;
  cast: CastMember[];
};
