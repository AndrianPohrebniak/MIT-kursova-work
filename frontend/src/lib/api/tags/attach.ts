import { request } from "@/lib/api/client";
import type { MyShow } from "@/types/myShow";

export const attachTag = (apiKey: string, myShowId: number, tagId: number) =>
  request<MyShow>(`/my-shows/${myShowId}/tags/${tagId}`, apiKey, "PUT");
