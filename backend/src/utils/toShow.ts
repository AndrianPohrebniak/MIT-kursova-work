import type { Show, TvmazeShow } from '../types/show.js';

export const toShow = (show: TvmazeShow): Show => ({
  tvmazeId: show.id,
  title: show.name,
  premiered: show.premiered,
  status: show.status,
  genres: show.genres,
  image: show.image?.medium ?? null,
});
