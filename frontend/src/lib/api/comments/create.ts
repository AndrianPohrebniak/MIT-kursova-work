import { request } from "@/lib/api/client";
import type { Comment } from "@/types/comment";

export const addComment = (apiKey: string, tvmazeId: number, text: string) =>
  request<Comment>(`/shows/${tvmazeId}/comments`, apiKey, "POST", { text });
