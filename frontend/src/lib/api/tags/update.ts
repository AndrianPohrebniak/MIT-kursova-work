import { request } from "@/lib/api/client";
import type { Tag } from "@/types/tag";

export const renameTag = (apiKey: string, id: number, name: string) =>
  request<Tag>(`/tags/${id}`, apiKey, "PATCH", { name });
