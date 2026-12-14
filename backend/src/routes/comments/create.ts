import type { RequestHandler } from 'express';
import { ERRORS } from '../../constants/error.js';
import { addComment } from '../../lib/comments/create.js';
import { listComments } from '../../lib/comments/list.js';
import type { Db } from '../../lib/db.js';
import { getShow } from '../../services/tvmaze.js';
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

    try {
      if (!(await getShow(tvmazeId))) {
        res.status(404).json({ error: ERRORS.SHOW_NOT_FOUND });
        return;
      }
    } catch (error) {
      console.error(error);
      res.status(502).json({ error: ERRORS.TVMAZE_UNAVAILABLE });
      return;
    }

    const id = addComment(db, res.locals.apiKeyId, tvmazeId, text);
    const comments = listComments(db, res.locals.apiKeyId, tvmazeId);
    res.status(201).json(comments.find((comment) => comment.id === id));
  };
