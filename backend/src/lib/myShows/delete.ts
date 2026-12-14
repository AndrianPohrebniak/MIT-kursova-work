import type { Db } from '../db.js';

export function deleteMyShow(db: Db, apiKeyId: number, id: number): boolean {
  const result = db.prepare('DELETE FROM my_shows WHERE id = ? AND api_key_id = ?').run(id, apiKeyId);
  return result.changes > 0;
}
