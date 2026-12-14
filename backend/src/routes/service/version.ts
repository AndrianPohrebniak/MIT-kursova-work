import type { RequestHandler } from 'express';
import { appVersion } from '../../lib/version.js';

export const versionHandler: RequestHandler = (req, res) => {
  res.json(appVersion);
};
