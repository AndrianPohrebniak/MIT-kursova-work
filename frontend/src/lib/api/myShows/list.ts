import { request } from "@/lib/api/client";
import type { ListFilters, MyShow } from "@/types/myShow";

export const getMyShows = (apiKey: string, filters?: ListFilters) => {
  const params = new URLSearchParams();
  if (filters?.status) params.set("status", filters.status);
  if (filters?.tagId) params.set("tag", String(filters.tagId));
  if (filters) {
    params.set("sort", filters.sort);
    params.set("order", filters.order);
  }
  return request<MyShow[]>(`/my-shows?${params}`, apiKey);
};
