import express from 'express';
import { ERRORS } from './constants/error.js';
import type { Db } from './lib/db.js';
import { requireApiKey } from './middleware/apiKey.js';
import { cors } from './middleware/cors.js';
import { errorHandler } from './middleware/errorHandler.js';
import { meRouter } from './routes/me.js';
import { myShowsRouter } from './routes/myShows.js';
import { notesRouter } from './routes/notes.js';
import { showsRouter } from './routes/shows.js';
import { tagsRouter } from './routes/tags.js';
import { serviceRouter } from './routes/service.js';

export function createApp(db: Db, allowedOrigin: string) {
  const app = express();
  app.disable('x-powered-by');

  app.use(cors(allowedOrigin));
  app.use(serviceRouter);
  app.use(requireApiKey(db)); // everything below needs a key
  app.use('/me', meRouter(db));
  app.use('/shows', showsRouter);
  app.use('/my-shows', myShowsRouter(db));
  app.use('/notes', notesRouter(db));
  app.use('/tags', tagsRouter(db));

  app.use((req, res) => {
    res.status(404).json({ error: ERRORS.NOT_FOUND });
  });

  app.use(errorHandler);

  return app;
}
