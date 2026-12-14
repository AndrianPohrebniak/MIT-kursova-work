import { request } from "@/lib/api/client";
import type { Note } from "@/types/note";

export const updateNote = (apiKey: string, id: number, text: string) =>
  request<Note>(`/notes/${id}`, apiKey, "PATCH", { text });
