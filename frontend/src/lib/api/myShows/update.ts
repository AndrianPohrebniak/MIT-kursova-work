import { request } from "@/lib/api/client";
import type { MyShow, MyShowChanges } from "@/types/myShow";

export const updateMyShow = (apiKey: string, id: number, changes: MyShowChanges) =>
  request<MyShow>(`/my-shows/${id}`, apiKey, "PATCH", changes);
