import type { MyShow, ShowStatus } from '../types/myShow.js';
import type { Db } from './db.js';

const COLUMNS = 'id, tvmaze_id AS tvmazeId, title, status, rating, created_at AS createdAt';

export function listMyShows(db: Db, apiKeyId: number, status?: ShowStatus): MyShow[] {
  return db
    .prepare<unknown[], MyShow>(
      `SELECT ${COLUMNS} FROM my_shows
       WHERE api_key_id = @apiKeyId AND (@status IS NULL OR status = @status)
       ORDER BY id DESC`,
    )
    .all({ apiKeyId, status: status ?? null });
}

// Returns undefined when the show is already in the list.
export function addMyShow(
  db: Db,
  apiKeyId: number,
  show: { tvmazeId: number; title: string; status: ShowStatus },
): MyShow | undefined {
  return db
    .prepare<unknown[], MyShow>(
      `INSERT INTO my_shows (api_key_id, tvmaze_id, title, status)
       VALUES (@apiKeyId, @tvmazeId, @title, @status)
       ON CONFLICT (api_key_id, tvmaze_id) DO NOTHING
       RETURNING ${COLUMNS}`,
    )
    .get({ apiKeyId, ...show });
}
