"use client";

import Image from "next/image";
import { useActionState } from "react";
import { ERRORS } from "@/constants/error";
import { searchShows, type Show } from "@/lib/api";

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
        <input
          name="query"
          type="search"
          required
          maxLength={100}
          aria-label="Назва серіалу"
          placeholder="Назва серіалу"
          className="flex-1 rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-zinc-100 px-4 py-2 font-medium text-zinc-900 disabled:opacity-50"
        >
          Знайти
        </button>
      </form>

      {isPending && <p className="mt-4">Завантаження...</p>}
      {state.error && <p className="mt-4 text-red-400">{state.error}</p>}
      {state.shows?.length === 0 && <p className="mt-4">Нічого не знайдено.</p>}

      <ul className="mt-4 space-y-3">
        {state.shows?.map((show) => (
          <li key={show.tvmazeId} className="flex gap-3 rounded border border-zinc-800 p-3">
            {show.image && (
              <Image
                src={show.image}
                alt=""
                width={60}
                height={84}
                unoptimized
                className="h-21 w-15 rounded object-cover"
              />
            )}
            <div>
              <h2 className="font-medium">{show.title}</h2>
              <p className="text-sm text-zinc-400">
                {[show.premiered?.slice(0, 4), show.genres.join(", ")].filter(Boolean).join(" · ")}
              </p>
            </div>
          </li>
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
