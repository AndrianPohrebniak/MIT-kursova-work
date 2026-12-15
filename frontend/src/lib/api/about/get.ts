import { request } from "@/lib/api/client";
import type { About } from "@/types/about";

export const getAbout = (apiKey: string) => request<About>("/about", apiKey);
