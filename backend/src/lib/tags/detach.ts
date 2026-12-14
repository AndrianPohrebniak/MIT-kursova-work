import type { Db } from '../db.js';

export function detachTag(db: Db, myShowId: number, tagId: number): void {
  db.prepare('DELETE FROM my_show_tags WHERE my_show_id = ? AND tag_id = ?').run(myShowId, tagId);
}
