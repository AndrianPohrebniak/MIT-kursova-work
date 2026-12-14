import type { Tag } from '../../types/tag.js';
import type { Db } from '../db.js';

// Returns undefined when the name is already taken.
export function renameTag(db: Db, id: number, name: string): Tag | undefined {
  return db
    .prepare<[string, number], Tag>('UPDATE OR IGNORE tags SET name = ? WHERE id = ? RETURNING id, name')
    .get(name, id);
}
