import { request } from "@/lib/api/client";
import type { Me } from "@/types/user";

export const updateMe = (apiKey: string, profile: Me) =>
  request<Me>("/me", apiKey, "PATCH", profile);
