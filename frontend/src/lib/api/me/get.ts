import { request } from "@/lib/api/client";
import type { Me } from "@/types/user";

export const getMe = (apiKey: string) => request<Me>("/me", apiKey);
