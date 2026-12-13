"use client";

import { setApiKey } from "@/lib/apiKey";

export function KeyForm() {
  const save = (formData: FormData) => {
    setApiKey(String(formData.get("apiKey") ?? "").trim());
  };

  return (
    <form action={save} className="flex gap-2">
      <input
        name="apiKey"
        type="password"
        required
        aria-label="API key"
        placeholder="API key"
        className="flex-1 rounded border border-zinc-700 bg-zinc-900 px-3 py-2"
      />
      <button type="submit" className="rounded bg-zinc-100 px-4 py-2 font-medium text-zinc-900">
        Увійти
      </button>
    </form>
  );
}
