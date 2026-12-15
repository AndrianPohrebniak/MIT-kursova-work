import type { LogFilters, RequestLog } from '../../types/requestLog.js';
import type { Db } from '../db.js';

export function listRequestLogs(db: Db, filters: LogFilters): RequestLog[] {
  return db
    .prepare<unknown[], RequestLog>(
      `SELECT id, created_at AS createdAt, api_key_id AS apiKeyId, key_name AS keyName,
         method, path, status, duration_ms AS durationMs
       FROM request_logs
       WHERE (@key IS NULL OR key_name = @key)
         AND (@status IS NULL OR status = @status)
         AND (@method IS NULL OR method = @method)
       ORDER BY id DESC LIMIT @limit`,
    )
    .all({
      key: filters.key ?? null,
      status: filters.status ?? null,
      method: filters.method ?? null,
      limit: filters.limit,
    });
}
