import type { ShowStatus } from './myShow.js';

export type Stats = {
  shows: number;
  byStatus: Record<ShowStatus, number>;
  averageRating: number | null;
  notes: number;
  tags: number;
};
