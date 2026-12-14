import type { MyShow, ShowStatus } from '../types/myShow.js';
import type { Db } from './db.js';

const COLUMNS = `id, tvmaze_id AS tvmazeId, title, status, rating, created_at AS createdAt,
  (SELECT url FROM posters WHERE posters.tvmaze_id = my_shows.tvmaze_id) AS image`;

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

export function findMyShow(db: Db, apiKeyId: number, id: number): MyShow | undefined {
  return db
    .prepare<unknown[], MyShow>(
      `SELECT ${COLUMNS} FROM my_shows WHERE id = @id AND api_key_id = @apiKeyId`,
    )
    .get({ id, apiKeyId });
}

export function updateMyShow(db: Db, apiKeyId: number, show: MyShow): MyShow | undefined {
  db.prepare(
    `UPDATE my_shows SET status = @status, rating = @rating
     WHERE id = @id AND api_key_id = @apiKeyId`,
  ).run({ id: show.id, status: show.status, rating: show.rating, apiKeyId });
  return findMyShow(db, apiKeyId, show.id);
}

export function deleteMyShow(db: Db, apiKeyId: number, id: number): boolean {
  const result = db.prepare('DELETE FROM my_shows WHERE id = ? AND api_key_id = ?').run(id, apiKeyId);
  return result.changes > 0;
}

export function savePoster(db: Db, tvmazeId: number, url: string): void {
  db.prepare('INSERT OR REPLACE INTO posters (tvmaze_id, url) VALUES (?, ?)').run(tvmazeId, url);
}
