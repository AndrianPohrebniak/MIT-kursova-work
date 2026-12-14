import type { SHOW_STATUSES } from '../constants/status.js';

export type ShowStatus = (typeof SHOW_STATUSES)[number];

export type MyShow = {
  id: number;
  tvmazeId: number;
  title: string;
  status: ShowStatus;
  rating: number | null;
  image: string | null;
  createdAt: string;
};
