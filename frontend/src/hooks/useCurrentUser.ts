"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { setApiKey, useApiKey } from "@/hooks/useApiKey";
import { ApiError } from "@/lib/api/client";
import { getMe } from "@/lib/api/me/get";
import type { Me } from "@/types/user";

type Result = { key: string; user?: Me; error?: string };

// Checks the stored key against the API. A wrong key is removed.
export function useCurrentUser() {
  const apiKey = useApiKey();
  const [result, setResult] = useState<Result>({ key: "" });

  useEffect(() => {
    if (!apiKey) return;
    let ignore = false;

    getMe(apiKey)
      .then((user) => {
        if (!ignore) setResult({ key: apiKey, user });
      })
      .catch((error: unknown) => {
        if (ignore) return;
        const status = error instanceof ApiError ? error.status : undefined;
        let message: string = status === 429 ? ERRORS.RATE_LIMITED : ERRORS.API_UNAVAILABLE;
        if (status === 401) message = ERRORS.INVALID_API_KEY;
        setResult({ key: apiKey, error: message });
        if (status === 401) setApiKey("");
      });

    return () => {
      ignore = true;
    };
  }, [apiKey]);

  // A result for a previous key is stale, but its error still explains the logout.
  const isCurrent = result.key === apiKey;

  // Keeps the header in sync after the profile is saved.
  const setUser = (user: Me) => setResult({ key: apiKey, user });

  return {
    apiKey,
    user: isCurrent ? result.user : undefined,
    setUser,
    error: isCurrent || !apiKey ? result.error : undefined,
    isLoading: Boolean(apiKey) && !isCurrent,
  };
}
