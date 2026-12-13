"use client";

import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/TextInput";
import { setApiKey } from "@/hooks/useApiKey";

export function KeyForm() {
  const save = (formData: FormData) => {
    setApiKey(String(formData.get("apiKey") ?? "").trim());
  };

  return (
    <form action={save} className="flex gap-2">
      <TextInput name="apiKey" type="password" required aria-label="API key" placeholder="API key" />
      <Button type="submit">Увійти</Button>
    </form>
  );
}
