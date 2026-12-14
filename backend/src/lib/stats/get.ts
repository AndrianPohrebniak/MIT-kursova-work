import { SHOW_STATUSES } from '../../constants/status.js';
import type { ShowStatus } from '../../types/myShow.js';
import type { Stats } from '../../types/stats.js';
import type { Db } from '../db.js';

export function getStats(db: Db, apiKeyId: number): Stats {
  const totals = db
    .prepare<unknown[], Omit<Stats, 'byStatus'>>(
      `SELECT
         (SELECT COUNT(*) FROM my_shows WHERE api_key_id = @apiKeyId) AS shows,
         (SELECT ROUND(AVG(rating), 1) FROM my_shows WHERE api_key_id = @apiKeyId) AS averageRating,
         (SELECT COUNT(*) FROM notes WHERE my_show_id IN
           (SELECT id FROM my_shows WHERE api_key_id = @apiKeyId)) AS notes,
         (SELECT COUNT(*) FROM tags WHERE api_key_id = @apiKeyId) AS tags`,
    )
    .get({ apiKeyId }) as Omit<Stats, 'byStatus'>;

  const byStatus = Object.fromEntries(SHOW_STATUSES.map((status) => [status, 0])) as Stats['byStatus'];
  const rows = db
    .prepare<[number], { status: ShowStatus; count: number }>(
      'SELECT status, COUNT(*) AS count FROM my_shows WHERE api_key_id = ? GROUP BY status',
    )
    .all(apiKeyId);
  for (const { status, count } of rows) byStatus[status] = count;

  return { ...totals, byStatus };
}
