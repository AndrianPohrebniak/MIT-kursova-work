import type { Db } from '../db.js';

// Only the author can delete a comment.
export function deleteComment(db: Db, apiKeyId: number, id: number): boolean {
  const result = db.prepare('DELETE FROM comments WHERE id = ? AND api_key_id = ?').run(id, apiKeyId);
  return result.changes > 0;
}
