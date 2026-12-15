import express from 'express';
import { ERRORS } from './constants/error.js';
import { RATE_LIMIT_PER_MINUTE } from './constants/limits.js';
import type { Db } from './lib/db.js';
import { requireApiKey } from './middleware/apiKey.js';
import { cors } from './middleware/cors.js';
import { errorHandler } from './middleware/errorHandler.js';
import { rateLimit } from './middleware/rateLimit.js';
import { requestLogger } from './middleware/requestLogger.js';
import { adminRouter } from './routes/admin/index.js';
import { commentsRouter } from './routes/comments/index.js';
import { meRouter } from './routes/me/index.js';
import { myShowsRouter } from './routes/myShows/index.js';
import { notesRouter } from './routes/notes/index.js';
import { showsRouter } from './routes/shows/index.js';
import { statsRouter } from './routes/stats/index.js';
import { tagsRouter } from './routes/tags/index.js';
import { serviceRouter } from './routes/service/index.js';

export function createApp(
  db: Db,
  allowedOrigin: string,
  limit = RATE_LIMIT_PER_MINUTE,
  adminKey?: string,
) {
  const app = express();
  app.disable('x-powered-by');

  app.use(cors(allowedOrigin));
  app.use(requestLogger(db));
  app.use(serviceRouter);
  app.use('/admin', adminRouter(db, adminKey)); // has its own key
  app.use(requireApiKey(db)); // everything below needs a key
  app.use(rateLimit(limit));
  app.use('/me', meRouter(db));
  app.use('/shows', showsRouter(db));
  app.use('/comments', commentsRouter(db));
  app.use('/my-shows', myShowsRouter(db));
  app.use('/notes', notesRouter(db));
  app.use('/tags', tagsRouter(db));
  app.use('/stats', statsRouter(db));

  app.use((req, res) => {
    res.status(404).json({ error: ERRORS.NOT_FOUND });
  });

  app.use(errorHandler);

  return app;
}
