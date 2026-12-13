"use client";

import { useActionState } from "react";
import { ShowCard } from "@/components/shows/ShowCard";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/TextInput";
import { MAX_QUERY_LENGTH } from "@/constants/api";
import { ERRORS } from "@/constants/error";
import { searchShows } from "@/lib/api";
import type { Show } from "@/types/api";

type State = { shows?: Show[]; error?: string };

export function ShowSearch({ apiKey }: { apiKey: string }) {
  const [state, search, isPending] = useActionState(
    async (_previous: State, formData: FormData): Promise<State> => {
      const query = String(formData.get("query") ?? "").trim();
      if (!query) return {};

      try {
        return { shows: await searchShows(apiKey, query) };
      } catch {
        return { error: ERRORS.SEARCH_FAILED };
      }
    },
    {},
  );

  return (
    <div className="mt-8">
      <form action={search} className="flex gap-2">
        <TextInput
          name="query"
          type="search"
          required
          maxLength={MAX_QUERY_LENGTH}
          aria-label="Назва серіалу"
          placeholder="Назва серіалу"
        />
        <Button type="submit" disabled={isPending}>
          Знайти
        </Button>
      </form>

      {isPending && <p className="mt-4">Завантаження...</p>}
      {state.error && <p className="mt-4 text-red-400">{state.error}</p>}
      {state.shows?.length === 0 && <p className="mt-4">Нічого не знайдено.</p>}

      <ul className="mt-4 space-y-3">
        {state.shows?.map((show) => (
          <ShowCard key={show.tvmazeId} show={show} />
        ))}
      </ul>

      <p className="mt-6 text-xs text-zinc-500">
        Дані:{" "}
        <a href="https://www.tvmaze.com" target="_blank" rel="noreferrer" className="underline">
          TVMaze
        </a>
      </p>
    </div>
  );
}
