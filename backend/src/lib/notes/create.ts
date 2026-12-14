import type { Note } from '../../types/note.js';
import type { Db } from '../db.js';
import { COLUMNS } from './columns.js';

export function addNote(db: Db, myShowId: number, text: string): Note {
  return db
    .prepare<[number, string], Note>(
      `INSERT INTO notes (my_show_id, text) VALUES (?, ?) RETURNING ${COLUMNS}`,
    )
    .get(myShowId, text) as Note;
}
