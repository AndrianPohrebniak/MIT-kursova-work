import type { Note } from '../../types/note.js';
import type { Db } from '../db.js';
import { COLUMNS, OWNED } from './columns.js';

export function updateNote(db: Db, apiKeyId: number, id: number, text: string): Note | undefined {
  return db
    .prepare<unknown[], Note>(
      `UPDATE notes SET text = @text WHERE id = @id AND ${OWNED} RETURNING ${COLUMNS}`,
    )
    .get({ id, text, apiKeyId });
}
