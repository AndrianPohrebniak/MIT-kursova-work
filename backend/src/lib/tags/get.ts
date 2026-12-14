import type { Tag } from '../../types/tag.js';
import type { Db } from '../db.js';

export function findTag(db: Db, apiKeyId: number, id: number): Tag | undefined {
  return db
    .prepare<[number, number], Tag>('SELECT id, name FROM tags WHERE id = ? AND api_key_id = ?')
    .get(id, apiKeyId);
}
