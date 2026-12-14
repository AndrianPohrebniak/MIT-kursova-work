import { request } from "@/lib/api/client";
import type { Tag } from "@/types/tag";

export const createTag = (apiKey: string, name: string) =>
  request<Tag>("/tags", apiKey, "POST", { name });
