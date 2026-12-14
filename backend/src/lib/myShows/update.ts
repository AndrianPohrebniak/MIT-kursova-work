import type { MyShow } from '../../types/myShow.js';
import type { Db } from '../db.js';
import { findMyShow } from './get.js';

export function updateMyShow(db: Db, apiKeyId: number, show: MyShow): MyShow | undefined {
  db.prepare(
    `UPDATE my_shows SET status = @status, rating = @rating
     WHERE id = @id AND api_key_id = @apiKeyId`,
  ).run({ id: show.id, status: show.status, rating: show.rating, apiKeyId });
  return findMyShow(db, apiKeyId, show.id);
}
