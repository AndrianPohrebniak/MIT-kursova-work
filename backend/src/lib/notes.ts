import type { Note } from '../types/note.js';
import type { Db } from './db.js';

const COLUMNS = 'id, text, created_at AS createdAt';
// A note belongs to the key that owns its show.
const OWNED = `my_show_id IN (SELECT id FROM my_shows WHERE api_key_id = @apiKeyId)`;

export function listNotes(db: Db, myShowId: number): Note[] {
  return db
    .prepare<[number], Note>(`SELECT ${COLUMNS} FROM notes WHERE my_show_id = ? ORDER BY id DESC`)
    .all(myShowId);
}

export function addNote(db: Db, myShowId: number, text: string): Note {
  return db
    .prepare<[number, string], Note>(
      `INSERT INTO notes (my_show_id, text) VALUES (?, ?) RETURNING ${COLUMNS}`,
    )
    .get(myShowId, text) as Note;
}

export function updateNote(db: Db, apiKeyId: number, id: number, text: string): Note | undefined {
  return db
    .prepare<unknown[], Note>(
      `UPDATE notes SET text = @text WHERE id = @id AND ${OWNED} RETURNING ${COLUMNS}`,
    )
    .get({ id, text, apiKeyId });
}

export function deleteNote(db: Db, apiKeyId: number, id: number): boolean {
  const result = db.prepare(`DELETE FROM notes WHERE id = @id AND ${OWNED}`).run({ id, apiKeyId });
  return result.changes > 0;
}
