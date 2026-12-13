import { API_URL } from "@/constants/api";
import type { Me, Show } from "@/types/api";

export class ApiError extends Error {
  constructor(public status: number) {
    super(`API request failed with status ${status}`);
  }
}

async function request<T>(path: string, apiKey: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { headers: { "X-API-Key": apiKey } });
  if (!response.ok) throw new ApiError(response.status);
  return response.json() as Promise<T>;
}

export const getMe = (apiKey: string) => request<Me>("/me", apiKey);

export const searchShows = (apiKey: string, query: string) =>
  request<Show[]>(`/shows/search?${new URLSearchParams({ q: query })}`, apiKey);
