import { request } from "@/lib/api/client";
import type { MyShow } from "@/types/myShow";

export const addMyShow = (apiKey: string, tvmazeId: number) =>
  request<MyShow>("/my-shows", apiKey, "POST", { tvmazeId });
