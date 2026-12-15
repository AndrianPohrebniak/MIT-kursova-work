import { createApp } from './app.js';
import { config } from './config.js';
import { openDb } from './lib/db.js';

const app = createApp(openDb(config.dbPath), config.allowedOrigin, config.rateLimit);

// Listen on localhost only: the public entry point is Nginx.
app.listen(config.port, '127.0.0.1', (error) => {
  if (error) throw error;
  console.log(`API listens on http://127.0.0.1:${config.port}`);
});
