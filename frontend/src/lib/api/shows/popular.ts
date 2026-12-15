import { request } from "@/lib/api/client";
import type { Show } from "@/types/show";

export const getPopularShows = (apiKey: string) => request<Show[]>("/shows/popular", apiKey);
