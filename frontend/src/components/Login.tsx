"use client";

import { useEffect, useState } from "react";
import { KeyForm } from "@/components/KeyForm";
import { ShowSearch } from "@/components/ShowSearch";
import { ERRORS } from "@/constants/error";
import { ApiError, getMe } from "@/lib/api";
import { setApiKey, useApiKey } from "@/lib/apiKey";

type Result = { key: string; name?: string; error?: string };

export function Login() {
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

  if (!apiKey) {
    return (
      <>
        <KeyForm />
        {result.error && <p className="mt-3 text-red-400">{result.error}</p>}
      </>
    );
  }

  // A result for a previous key is stale.
  const current = result.key === apiKey ? result : undefined;

  return (
    <section>
      {!current && <p>Завантаження...</p>}
      {current?.name && <p>Ви увійшли як {current.name}.</p>}
      {current?.error && <p className="text-red-400">{current.error}</p>}
      <button type="button" onClick={() => setApiKey("")} className="mt-4 text-sm underline">
        Вийти
      </button>
      {current?.name && <ShowSearch apiKey={apiKey} />}
    </section>
  );
}
