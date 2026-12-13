const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export type Me = { name: string };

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
