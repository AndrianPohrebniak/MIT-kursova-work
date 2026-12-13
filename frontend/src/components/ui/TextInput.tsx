import type { ComponentProps } from "react";

export function TextInput(props: Omit<ComponentProps<"input">, "className">) {
  return <input {...props} className="flex-1 rounded border border-zinc-700 bg-zinc-900 px-3 py-2" />;
}
