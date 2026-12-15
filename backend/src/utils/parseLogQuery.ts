import { ERRORS } from '../constants/error.js';
import { LOGS_DEFAULT_LIMIT, LOGS_MAX_LIMIT } from '../constants/limits.js';
import type { LogFilters } from '../types/requestLog.js';

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

export function parseLogQuery(
  query: Record<string, unknown>,
): { filters: LogFilters } | { error: string } {
  const { limit = String(LOGS_DEFAULT_LIMIT), key, status, method } = query;
  const invalid = { error: ERRORS.INVALID_LOG_QUERY };

  const limitNumber = Number(limit);
  if (!Number.isSafeInteger(limitNumber) || limitNumber < 1 || limitNumber > LOGS_MAX_LIMIT) {
    return invalid;
  }
  if (key !== undefined && (typeof key !== 'string' || !key || key.length > 100)) return invalid;

  const statusNumber = status === undefined ? undefined : Number(status);
  if (statusNumber !== undefined && !(Number.isSafeInteger(statusNumber) && statusNumber >= 100 && statusNumber <= 599)) {
    return invalid;
  }
  if (method !== undefined && (typeof method !== 'string' || !METHODS.includes(method))) {
    return invalid;
  }

  return { filters: { limit: limitNumber, key, status: statusNumber, method } };
}
