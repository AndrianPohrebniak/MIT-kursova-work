import type { Tag, TagWithCount } from '../types/tag.js';
import type { Db } from './db.js';

export function listTags(db: Db, apiKeyId: number): TagWithCount[] {
  return db
    .prepare<[number], TagWithCount>(
      `SELECT t.id, t.name, COUNT(st.my_show_id) AS showCount
       FROM tags t LEFT JOIN my_show_tags st ON st.tag_id = t.id
       WHERE t.api_key_id = ? GROUP BY t.id ORDER BY t.name COLLATE NOCASE`,
    )
    .all(apiKeyId);
}

export function findTag(db: Db, apiKeyId: number, id: number): Tag | undefined {
  return db
    .prepare<[number, number], Tag>('SELECT id, name FROM tags WHERE id = ? AND api_key_id = ?')
    .get(id, apiKeyId);
}

// Both return undefined when the name is already taken.
export function addTag(db: Db, apiKeyId: number, name: string): Tag | undefined {
  return db
    .prepare<[number, string], Tag>(
      'INSERT OR IGNORE INTO tags (api_key_id, name) VALUES (?, ?) RETURNING id, name',
    )
    .get(apiKeyId, name);
}

export function renameTag(db: Db, id: number, name: string): Tag | undefined {
  return db
    .prepare<[string, number], Tag>('UPDATE OR IGNORE tags SET name = ? WHERE id = ? RETURNING id, name')
    .get(name, id);
}

export function deleteTag(db: Db, id: number): void {
  db.prepare('DELETE FROM tags WHERE id = ?').run(id);
}

export function attachTag(db: Db, myShowId: number, tagId: number): void {
  db.prepare('INSERT OR IGNORE INTO my_show_tags (my_show_id, tag_id) VALUES (?, ?)').run(
    myShowId,
    tagId,
  );
}

export function detachTag(db: Db, myShowId: number, tagId: number): void {
  db.prepare('DELETE FROM my_show_tags WHERE my_show_id = ? AND tag_id = ?').run(myShowId, tagId);
}
