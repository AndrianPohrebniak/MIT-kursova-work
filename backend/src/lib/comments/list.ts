import type { Comment } from '../../types/comment.js';
import type { Db } from '../db.js';

// Comments are visible to every key. Only the name of the author is exposed.
export function listComments(db: Db, apiKeyId: number, tvmazeId: number): Comment[] {
  return db
    .prepare<unknown[], Omit<Comment, 'isMine'> & { isMine: number }>(
      `SELECT c.id, COALESCE(NULLIF(p.name, ''), k.name) AS author, c.text,
         c.created_at AS createdAt, c.api_key_id = @apiKeyId AS isMine
       FROM comments c
       JOIN api_keys k ON k.id = c.api_key_id
       LEFT JOIN profiles p ON p.api_key_id = c.api_key_id
       WHERE c.tvmaze_id = @tvmazeId ORDER BY c.id DESC`,
    )
    .all({ apiKeyId, tvmazeId })
    .map((row) => ({ ...row, isMine: Boolean(row.isMine) }));
}
