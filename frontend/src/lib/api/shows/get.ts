import { request } from "@/lib/api/client";
import type { ShowDetails } from "@/types/showDetails";

export const getShowDetails = (apiKey: string, tvmazeId: number) =>
  request<ShowDetails>(`/shows/${tvmazeId}`, apiKey);
