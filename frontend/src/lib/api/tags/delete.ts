import { request } from "@/lib/api/client";

export const deleteTag = (apiKey: string, id: number) =>
  request<void>(`/tags/${id}`, apiKey, "DELETE");
