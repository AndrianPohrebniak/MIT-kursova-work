import type { MyShow, ShowStatus } from '../../types/myShow.js';
import type { Db } from '../db.js';
import { COLUMNS, type Row, toMyShow } from './row.js';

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
