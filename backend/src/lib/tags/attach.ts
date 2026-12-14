import type { Db } from '../db.js';

export function attachTag(db: Db, myShowId: number, tagId: number): void {
  db.prepare('INSERT OR IGNORE INTO my_show_tags (my_show_id, tag_id) VALUES (?, ?)').run(
    myShowId,
    tagId,
  );
}
