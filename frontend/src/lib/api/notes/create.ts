import { request } from "@/lib/api/client";
import type { Note } from "@/types/note";

export const addNote = (apiKey: string, myShowId: number, text: string) =>
  request<Note>(`/my-shows/${myShowId}/notes`, apiKey, "POST", { text });
