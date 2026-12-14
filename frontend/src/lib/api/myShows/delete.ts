import { request } from "@/lib/api/client";

export const deleteMyShow = (apiKey: string, id: number) =>
  request<void>(`/my-shows/${id}`, apiKey, "DELETE");
