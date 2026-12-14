import { API_URL } from "@/constants/api";

export class ApiError extends Error {
  constructor(
    public status: number,
    public detail?: string,
  ) {
    super(`API request failed with status ${status}`);
  }
}

export async function request<T>(
  path: string,
  apiKey: string,
  method = "GET",
  body?: object,
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: { "X-API-Key": apiKey, ...(body && { "Content-Type": "application/json" }) },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) {
    const failure = await response.json().catch(() => undefined);
    throw new ApiError(response.status, failure?.error);
  }
  // 204 has no body.
  return (response.status === 204 ? undefined : await response.json()) as T;
}
