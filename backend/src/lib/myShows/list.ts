import { SORT_COLUMNS, SORT_ORDERS } from '../../constants/sort.js';
import type { ListFilters, MyShow } from '../../types/myShow.js';
import type { Db } from '../db.js';
import { COLUMNS, type Row, toMyShow } from './row.js';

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
