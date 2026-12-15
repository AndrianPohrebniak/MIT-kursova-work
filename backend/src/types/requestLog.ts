export type RequestLog = {
  id: number;
  createdAt: string;
  apiKeyId: number | null;
  keyName: string | null;
  method: string;
  path: string;
  status: number;
  durationMs: number;
};

export type LogFilters = { limit: number; key?: string; status?: number; method?: string };
