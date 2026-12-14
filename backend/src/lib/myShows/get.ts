import type { MyShow } from '../../types/myShow.js';
import type { Db } from '../db.js';
import { COLUMNS, type Row, toMyShow } from './row.js';

export function findMyShow(db: Db, apiKeyId: number, id: number): MyShow | undefined {
  const row = db
    .prepare<unknown[], Row>(
      `SELECT ${COLUMNS} FROM my_shows WHERE id = @id AND api_key_id = @apiKeyId`,
    )
    .get({ id, apiKeyId });
  return toMyShow(row);
}
