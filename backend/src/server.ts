import { createApp } from './app.js';
import { config } from './config.js';
import { openDb } from './lib/db.js';

const app = createApp(openDb(config.dbPath), config.allowedOrigin, config.rateLimit, config.adminKey);

// Localhost by default: the public entry point is Nginx.
app.listen(config.port, config.host, (error) => {
  if (error) throw error;
  console.log(`API listens on http://${config.host}:${config.port}`);
});
