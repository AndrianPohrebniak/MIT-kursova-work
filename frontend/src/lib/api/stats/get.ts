import { request } from "@/lib/api/client";
import type { Stats } from "@/types/stats";

export const getStats = (apiKey: string) => request<Stats>("/stats", apiKey);
