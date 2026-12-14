import type { Db } from '../db.js';

export function addComment(db: Db, apiKeyId: number, tvmazeId: number, text: string): number {
  const result = db
    .prepare('INSERT INTO comments (tvmaze_id, api_key_id, text) VALUES (?, ?, ?)')
    .run(tvmazeId, apiKeyId, text);
  return Number(result.lastInsertRowid);
}
