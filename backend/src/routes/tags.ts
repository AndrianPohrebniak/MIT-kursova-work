import express, { Router } from 'express';
import { ERRORS } from '../constants/error.js';
import type { Db } from '../lib/db.js';
import { addTag, deleteTag, findTag, listTags, renameTag } from '../lib/tags.js';
import { parseTagName } from '../utils/parseTagName.js';

export function tagsRouter(db: Db): Router {
  const router = Router();
  const json = express.json({ limit: '10kb' });

  router.get('/', (req, res) => {
    res.json(listTags(db, res.locals.apiKeyId));
  });

  router.post('/', json, (req, res) => {
    const name = parseTagName(req.body?.name);
    if (!name) {
      res.status(400).json({ error: ERRORS.INVALID_TAG_NAME });
      return;
    }

    const tag = addTag(db, res.locals.apiKeyId, name);
    if (!tag) {
      res.status(409).json({ error: ERRORS.TAG_EXISTS });
      return;
    }
    res.status(201).json(tag);
  });

  router.patch('/:tagId', json, (req, res) => {
    const tag = findTag(db, res.locals.apiKeyId, Number(req.params.tagId));
    if (!tag) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    const name = parseTagName(req.body?.name);
    if (!name) {
      res.status(400).json({ error: ERRORS.INVALID_TAG_NAME });
      return;
    }

    const renamed = renameTag(db, tag.id, name);
    if (!renamed) {
      res.status(409).json({ error: ERRORS.TAG_EXISTS });
      return;
    }
    res.json(renamed);
  });

  router.delete('/:tagId', (req, res) => {
    const tag = findTag(db, res.locals.apiKeyId, Number(req.params.tagId));
    if (!tag) {
      res.status(404).json({ error: ERRORS.NOT_FOUND });
      return;
    }
    deleteTag(db, tag.id);
    res.sendStatus(204);
  });

  return router;
}
