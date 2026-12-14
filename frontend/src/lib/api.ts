import { API_URL } from "@/constants/api";
import type { Me, MyShow, MyShowChanges, Show } from "@/types/api";

export class ApiError extends Error {
  constructor(public status: number) {
    super(`API request failed with status ${status}`);
  }
}

async function request<T>(path: string, apiKey: string, method = "GET", body?: object): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: { "X-API-Key": apiKey, ...(body && { "Content-Type": "application/json" }) },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw new ApiError(response.status);
  // 204 has no body.
  return (response.status === 204 ? undefined : await response.json()) as T;
}

export const getMe = (apiKey: string) => request<Me>("/me", apiKey);

export const searchShows = (apiKey: string, query: string) =>
  request<Show[]>(`/shows/search?${new URLSearchParams({ q: query })}`, apiKey);

export const getMyShows = (apiKey: string) => request<MyShow[]>("/my-shows", apiKey);

export const addMyShow = (apiKey: string, tvmazeId: number) =>
  request<MyShow>("/my-shows", apiKey, "POST", { tvmazeId });

export const updateMyShow = (apiKey: string, id: number, changes: MyShowChanges) =>
  request<MyShow>(`/my-shows/${id}`, apiKey, "PATCH", changes);

export const deleteMyShow = (apiKey: string, id: number) =>
  request<void>(`/my-shows/${id}`, apiKey, "DELETE");
