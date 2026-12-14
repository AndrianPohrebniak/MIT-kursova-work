import type { Note } from '../../types/note.js';
import type { Db } from '../db.js';
import { COLUMNS } from './columns.js';

export function listNotes(db: Db, myShowId: number): Note[] {
  return db
    .prepare<[number], Note>(`SELECT ${COLUMNS} FROM notes WHERE my_show_id = ? ORDER BY id DESC`)
    .all(myShowId);
}
