import { request } from "@/lib/api/client";
import type { Note } from "@/types/note";

export const getNotes = (apiKey: string, myShowId: number) =>
  request<Note[]>(`/my-shows/${myShowId}/notes`, apiKey);
