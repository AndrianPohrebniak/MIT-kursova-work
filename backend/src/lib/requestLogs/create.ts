import { MAX_LOG_ROWS } from '../../constants/limits.js';
import type { RequestLog } from '../../types/requestLog.js';
import type { Db } from '../db.js';

export function addRequestLog(db: Db, log: Omit<RequestLog, 'id'>): void {
  const { lastInsertRowid } = db
    .prepare(
      `INSERT INTO request_logs (created_at, api_key_id, key_name, method, path, status, duration_ms)
       VALUES (@createdAt, @apiKeyId, @keyName, @method, @path, @status, @durationMs)`,
    )
    .run(log);

  // Keep only the newest rows, so the table cannot fill the disk.
  db.prepare('DELETE FROM request_logs WHERE id <= ?').run(Number(lastInsertRowid) - MAX_LOG_ROWS);
}
