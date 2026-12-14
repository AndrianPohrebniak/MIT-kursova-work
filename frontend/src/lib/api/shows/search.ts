import { request } from "@/lib/api/client";
import type { Show } from "@/types/show";

export const searchShows = (apiKey: string, query: string) =>
  request<Show[]>(`/shows/search?${new URLSearchParams({ q: query })}`, apiKey);
