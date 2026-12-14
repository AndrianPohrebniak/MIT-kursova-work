import type { ListFilters } from "@/types/myShow";

export const DEFAULT_FILTERS: ListFilters = { status: "", tagId: "", sort: "created", order: "desc" };

export const SORT_LABELS: Record<ListFilters["sort"], string> = {
  created: "За датою додавання",
  title: "За назвою",
  rating: "За оцінкою",
};
