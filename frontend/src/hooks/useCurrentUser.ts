"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { setApiKey, useApiKey } from "@/hooks/useApiKey";
import { ApiError, getMe } from "@/lib/api";

type Result = { key: string; name?: string; error?: string };

// Checks the stored key against the API. A wrong key is removed.
export function useCurrentUser() {
  const apiKey = useApiKey();
  const [result, setResult] = useState<Result>({ key: "" });

  useEffect(() => {
    if (!apiKey) return;
    let ignore = false;

    getMe(apiKey)
      .then(({ name }) => {
        if (!ignore) setResult({ key: apiKey, name });
      })
      .catch((error: unknown) => {
        if (ignore) return;
        const isUnauthorized = error instanceof ApiError && error.status === 401;
        setResult({
          key: apiKey,
          error: isUnauthorized ? ERRORS.INVALID_API_KEY : ERRORS.API_UNAVAILABLE,
        });
        if (isUnauthorized) setApiKey("");
      });

    return () => {
      ignore = true;
    };
  }, [apiKey]);

  // A result for a previous key is stale, but its error still explains the logout.
  const isCurrent = result.key === apiKey;

  return {
    apiKey,
    name: isCurrent ? result.name : undefined,
    error: isCurrent || !apiKey ? result.error : undefined,
    isLoading: Boolean(apiKey) && !isCurrent,
  };
}
