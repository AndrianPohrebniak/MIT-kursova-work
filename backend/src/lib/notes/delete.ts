import type { Db } from '../db.js';
import { OWNED } from './columns.js';

export function deleteNote(db: Db, apiKeyId: number, id: number): boolean {
  const result = db.prepare(`DELETE FROM notes WHERE id = @id AND ${OWNED}`).run({ id, apiKeyId });
  return result.changes > 0;
}
