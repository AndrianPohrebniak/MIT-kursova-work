import express from 'express';

const PORT = Number(process.env.PORT) || 4000;

const app = express();
app.disable('x-powered-by');

// Listen on localhost only: the public entry point is Nginx.
app.listen(PORT, '127.0.0.1', (error) => {
  if (error) throw error;
  console.log(`API listens on http://127.0.0.1:${PORT}`);
});
