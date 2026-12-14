import { request } from "@/lib/api/client";
import type { Comment } from "@/types/comment";

export const getComments = (apiKey: string, tvmazeId: number) =>
  request<Comment[]>(`/shows/${tvmazeId}/comments`, apiKey);
