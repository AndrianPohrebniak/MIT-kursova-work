import { request } from "@/lib/api/client";
import type { TagWithCount } from "@/types/tag";

export const getTags = (apiKey: string) => request<TagWithCount[]>("/tags", apiKey);
