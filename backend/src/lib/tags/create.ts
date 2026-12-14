import type { Tag } from '../../types/tag.js';
import type { Db } from '../db.js';

// Returns undefined when the name is already taken.
export function addTag(db: Db, apiKeyId: number, name: string): Tag | undefined {
  return db
    .prepare<[number, string], Tag>(
      'INSERT OR IGNORE INTO tags (api_key_id, name) VALUES (?, ?) RETURNING id, name',
    )
    .get(apiKeyId, name);
}
