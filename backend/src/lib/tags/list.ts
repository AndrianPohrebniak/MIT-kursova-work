import type { TagWithCount } from '../../types/tag.js';
import type { Db } from '../db.js';

export function listTags(db: Db, apiKeyId: number): TagWithCount[] {
  return db
    .prepare<[number], TagWithCount>(
      `SELECT t.id, t.name, COUNT(st.my_show_id) AS showCount
       FROM tags t LEFT JOIN my_show_tags st ON st.tag_id = t.id
       WHERE t.api_key_id = ? GROUP BY t.id ORDER BY t.name COLLATE NOCASE`,
    )
    .all(apiKeyId);
}
