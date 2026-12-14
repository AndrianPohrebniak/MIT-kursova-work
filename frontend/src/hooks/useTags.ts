"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { attachTag } from "@/lib/api/tags/attach";
import { createTag } from "@/lib/api/tags/create";
import { deleteTag } from "@/lib/api/tags/delete";
import { detachTag } from "@/lib/api/tags/detach";
import { getTags } from "@/lib/api/tags/list";
import { renameTag } from "@/lib/api/tags/update";
import type { MyShow } from "@/types/myShow";
import type { TagWithCount } from "@/types/tag";

type ShowActions = { reload: () => Promise<void>; replace: (show: MyShow) => void };

export function useTags(apiKey: string, { reload, replace }: ShowActions) {
  const [list, setList] = useState<TagWithCount[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getTags(apiKey)
      .then((tags) => {
        if (!ignore) setList(tags);
      })
      .catch(() => {
        if (!ignore) setError(ERRORS.TAGS_FAILED);
      });

    return () => {
      ignore = true;
    };
  }, [apiKey]);

  // Runs an action, then reloads the counters.
  const run = async (action: () => Promise<void>) => {
    setError("");
    try {
      await action();
    } catch {
      setError(ERRORS.TAGS_FAILED);
    }
    setList(await getTags(apiKey));
  };

  // Makes the tags of a series match the given names. New names become new tags.
  const setShowTags = (show: MyShow, names: string[]) =>
    run(async () => {
      const wanted = [...new Set(names.map((name) => name.trim()).filter(Boolean))];
      const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

      for (const tag of show.tags) {
        if (!wanted.some((name) => same(name, tag.name))) {
          replace(await detachTag(apiKey, show.id, tag.id));
        }
      }
      for (const name of wanted) {
        if (show.tags.some((tag) => same(tag.name, name))) continue;
        const tag = list.find((item) => same(item.name, name)) ?? (await createTag(apiKey, name));
        replace(await attachTag(apiKey, show.id, tag.id));
      }
    });

  const rename = (id: number, name: string) =>
    run(async () => {
      await renameTag(apiKey, id, name);
      await reload();
    });

  const remove = (id: number) =>
    run(async () => {
      await deleteTag(apiKey, id);
      await reload();
    });

  return { list, error, setShowTags, rename, remove };
}

export type Tags = ReturnType<typeof useTags>;
