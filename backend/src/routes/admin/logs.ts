import type { RequestHandler } from 'express';
import type { Db } from '../../lib/db.js';
import { listRequestLogs } from '../../lib/requestLogs/list.js';
import { parseLogQuery } from '../../utils/parseLogQuery.js';

export const listLogsHandler =
  (db: Db): RequestHandler =>
  (req, res) => {
    const parsed = parseLogQuery(req.query);
    if ('error' in parsed) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    res.json(listRequestLogs(db, parsed.filters));
  };
