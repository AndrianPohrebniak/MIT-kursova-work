import type { ShowDetails, TvmazeShowDetails } from '../types/showDetails.js';
import { stripHtml } from './stripHtml.js';
import { toShow } from './toShow.js';

export const toShowDetails = (show: TvmazeShowDetails): Omit<ShowDetails, 'imdbRating'> => ({
  ...toShow(show),
  summary: stripHtml(show.summary ?? ''),
  language: show.language,
  runtime: show.averageRuntime,
  ended: show.ended,
  officialSite: show.officialSite,
  channel: show.network?.name ?? show.webChannel?.name ?? null,
  tvmazeRating: show.rating.average,
  imdbId: show.externals.imdb,
  cast: show._embedded.cast.map(({ person, character }) => ({
    id: person.id,
    name: person.name,
    character: character.name,
    image: person.image?.medium ?? null,
  })),
});
