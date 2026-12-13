"use client";

import { KeyForm } from "@/components/auth/KeyForm";
import { ShowSearch } from "@/components/shows/ShowSearch";
import { setApiKey } from "@/hooks/useApiKey";
import { useCurrentUser } from "@/hooks/useCurrentUser";

export function Login() {
  const { apiKey, name, error, isLoading } = useCurrentUser();

  if (!apiKey) {
    return (
      <>
        <KeyForm />
        {error && <p className="mt-3 text-red-400">{error}</p>}
      </>
    );
  }

  return (
    <section>
      {isLoading && <p>Завантаження...</p>}
      {name && <p>Ви увійшли як {name}.</p>}
      {error && <p className="text-red-400">{error}</p>}
      <button type="button" onClick={() => setApiKey("")} className="mt-4 text-sm underline">
        Вийти
      </button>
      {name && <ShowSearch apiKey={apiKey} />}
    </section>
  );
}
