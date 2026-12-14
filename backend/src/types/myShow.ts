import type { SORT_COLUMNS, SORT_ORDERS } from '../constants/sort.js';
import type { SHOW_STATUSES } from '../constants/status.js';
import type { Tag } from './tag.js';

export type ShowStatus = (typeof SHOW_STATUSES)[number];

export type MyShow = {
  id: number;
  tvmazeId: number;
  title: string;
  status: ShowStatus;
  rating: number | null;
  image: string | null;
  tags: Tag[];
  createdAt: string;
};

export type ListFilters = {
  status?: ShowStatus;
  tagId?: number;
  sort: keyof typeof SORT_COLUMNS;
  order: keyof typeof SORT_ORDERS;
};
