import type { RequestHandler } from 'express';
import { ABOUT } from '../../constants/about.js';
import { appVersion } from '../../lib/version.js';

export const aboutHandler: RequestHandler = (req, res) => {
  res.json({ ...ABOUT, project: { ...ABOUT.project, ...appVersion } });
};
