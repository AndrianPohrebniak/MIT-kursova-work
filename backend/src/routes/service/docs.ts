import type { RequestHandler } from 'express';
import { docsPage } from '../../docs/page.js';

export const docsHandler: RequestHandler = (req, res) => {
  res.type('html').send(docsPage);
};
