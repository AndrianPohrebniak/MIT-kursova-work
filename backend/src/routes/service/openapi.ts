import type { RequestHandler } from 'express';
import { openApi } from '../../docs/openapi.js';

export const openApiHandler: RequestHandler = (req, res) => {
  res.json(openApi);
};
