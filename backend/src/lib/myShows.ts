import { SORT_COLUMNS, SORT_ORDERS } from '../constants/sort.js';
import type { ListFilters, MyShow, ShowStatus } from '../types/myShow.js';
import type { Db } from './db.js';

const COLUMNS = `id, tvmaze_id AS tvmazeId, title, status, rating, created_at AS createdAt,
  (SELECT url FROM posters WHERE posters.tvmaze_id = my_shows.tvmaze_id) AS image,
  (SELECT json_group_array(json_object('id', tags.id, 'name', tags.name))
   FROM my_show_tags JOIN tags ON tags.id = my_show_tags.tag_id
   WHERE my_show_tags.my_show_id = my_shows.id) AS tags`;

// SQLite returns the tags as a JSON string.
type Row = Omit<MyShow, 'tags'> & { tags: string };

const toMyShow = (row: Row | undefined): MyShow | undefined =>
  row && { ...row, tags: JSON.parse(row.tags) as MyShow['tags'] };

export function listMyShows(db: Db, apiKeyId: number, filters: ListFilters): MyShow[] {
  const column = SORT_COLUMNS[filters.sort];
  const order = SORT_ORDERS[filters.order];

  return db
    .prepare<unknown[], Row>(
      `SELECT ${COLUMNS} FROM my_shows
       WHERE api_key_id = @apiKeyId
         AND (@status IS NULL OR status = @status)
         AND (@tagId IS NULL OR id IN (SELECT my_show_id FROM my_show_tags WHERE tag_id = @tagId))
       ORDER BY ${column} ${order} NULLS LAST, id DESC`,
    )
    .all({ apiKeyId, status: filters.status ?? null, tagId: filters.tagId ?? null })
    .map((row) => toMyShow(row) as MyShow);
}

// Returns undefined when the show is already in the list.
export function addMyShow(
  db: Db,
  apiKeyId: number,
  show: { tvmazeId: number; title: string; status: ShowStatus },
): MyShow | undefined {
  const row = db
    .prepare<unknown[], Row>(
      `INSERT INTO my_shows (api_key_id, tvmaze_id, title, status)
       VALUES (@apiKeyId, @tvmazeId, @title, @status)
       ON CONFLICT (api_key_id, tvmaze_id) DO NOTHING
       RETURNING ${COLUMNS}`,
    )
    .get({ apiKeyId, ...show });
  return toMyShow(row);
}

export function findMyShow(db: Db, apiKeyId: number, id: number): MyShow | undefined {
  const row = db
    .prepare<unknown[], Row>(
      `SELECT ${COLUMNS} FROM my_shows WHERE id = @id AND api_key_id = @apiKeyId`,
    )
    .get({ id, apiKeyId });
  return toMyShow(row);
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
