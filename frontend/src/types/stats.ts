import type { ShowStatus } from "@/types/myShow";

export type Stats = {
  shows: number;
  byStatus: Record<ShowStatus, number>;
  averageRating: number | null;
  notes: number;
  tags: number;
};
