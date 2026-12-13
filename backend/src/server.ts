import express from 'express';
import { serviceRouter } from './routes/service.js';

const PORT = Number(process.env.PORT) || 4000;

const app = express();
app.disable('x-powered-by');
app.use(serviceRouter);

// Listen on localhost only: the public entry point is Nginx.
app.listen(PORT, '127.0.0.1', (error) => {
  if (error) throw error;
  console.log(`API listens on http://127.0.0.1:${PORT}`);
});
