import type { Show } from "@/types/show";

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
