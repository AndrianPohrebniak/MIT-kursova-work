import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import type { Db } from '../../lib/db.js';
import { createComment } from '../../services/comments/create.js';
import { isPositiveInt } from '../../utils/isPositiveInt.js';
import { parseNoteText } from '../../utils/parseNoteText.js';

export const createCommentHandler =
  (db: Db): RequestHandler =>
  async (req, res) => {
    const tvmazeId = Number(req.params.id);
    const text = parseNoteText(req.body?.text);
    if (!isPositiveInt(tvmazeId)) {
      res.status(400).json({ error: ERRORS.INVALID_TVMAZE_ID });
      return;
    }
    if (!text) {
      res.status(400).json({ error: ERRORS.INVALID_NOTE });
      return;
    }

    res.status(201).json(await createComment(db, res.locals.apiKeyId, tvmazeId, text));
  };
