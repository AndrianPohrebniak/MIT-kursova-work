import { request } from "@/lib/api/client";

export const deleteComment = (apiKey: string, id: number) =>
  request<void>(`/comments/${id}`, apiKey, "DELETE");
