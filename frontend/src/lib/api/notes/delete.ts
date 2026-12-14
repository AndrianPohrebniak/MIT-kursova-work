import { request } from "@/lib/api/client";

export const deleteNote = (apiKey: string, id: number) =>
  request<void>(`/notes/${id}`, apiKey, "DELETE");
