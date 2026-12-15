import { appVersion } from '../lib/version.js';
import { mePaths } from './paths/me.js';
import { myShowsPaths } from './paths/myShows.js';
import { notesPaths } from './paths/notes.js';
import { servicePaths } from './paths/service.js';
import { showsPaths } from './paths/shows.js';
import { tagsPaths } from './paths/tags.js';
import { schemas } from './schemas.js';

export const openApi = {
  openapi: '3.1.0',
  info: {
    title: 'Series Tracker API',
    version: appVersion.version,
    description:
      'Track TV series. Data comes from TVMaze. Press Authorize and paste your API key: ' +
      'it is sent in the X-API-Key header. Each key may send a limited number of requests per minute.',
  },
  // A relative URL: "Try it out" calls the same host that serves this page.
  servers: [{ url: '/' }],
  security: [{ ApiKey: [] }],
  components: {
    securitySchemes: { ApiKey: { type: 'apiKey', in: 'header', name: 'X-API-Key' } },
    schemas,
  },
  paths: {
    ...servicePaths,
    ...mePaths,
    ...showsPaths,
    ...myShowsPaths,
    ...notesPaths,
    ...tagsPaths,
  },
};
