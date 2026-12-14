import { ERRORS } from '../constants/error.js';
import { SORT_COLUMNS, SORT_ORDERS } from '../constants/sort.js';
import type { ListFilters } from '../types/myShow.js';
import { isShowStatus } from './isShowStatus.js';

export function parseListQuery(
  query: Record<string, unknown>,
): { filters: ListFilters } | { error: string } {
  const { status, tag, sort = 'created', order = 'desc' } = query;

  if (status !== undefined && !isShowStatus(status)) return { error: ERRORS.INVALID_STATUS };
  const tagId = tag === undefined ? undefined : Number(tag);
  if (tagId !== undefined && !(Number.isSafeInteger(tagId) && tagId > 0)) {
    return { error: ERRORS.INVALID_TAG };
  }
  if (typeof sort !== 'string' || !Object.hasOwn(SORT_COLUMNS, sort)) {
    return { error: ERRORS.INVALID_SORT };
  }
  if (typeof order !== 'string' || !Object.hasOwn(SORT_ORDERS, order)) {
    return { error: ERRORS.INVALID_SORT };
  }

  return {
    filters: {
      status,
      tagId,
      sort: sort as ListFilters['sort'],
      order: order as ListFilters['order'],
    },
  };
}
