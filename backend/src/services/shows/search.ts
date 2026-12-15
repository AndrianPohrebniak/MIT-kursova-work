import { searchShows } from '../../clients/tvmaze.js';
import { callTvmaze } from '../callTvmaze.js';

export const findShows = (query: string) => callTvmaze(() => searchShows(query));
