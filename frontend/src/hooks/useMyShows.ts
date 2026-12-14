"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { addMyShow } from "@/lib/api/myShows/create";
import { ApiError } from "@/lib/api/client";
import { deleteMyShow } from "@/lib/api/myShows/delete";
import { getMyShows } from "@/lib/api/myShows/list";
import { updateMyShow } from "@/lib/api/myShows/update";
import type { MyShow, MyShowChanges } from "@/types/myShow";

export function useMyShows(apiKey: string) {
  const [shows, setShows] = useState<MyShow[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getMyShows(apiKey)
      .then((list) => {
        if (!ignore) setShows(list);
      })
      .catch(() => {
        if (!ignore) setError(ERRORS.LIST_FAILED);
      });

    return () => {
      ignore = true;
    };
  }, [apiKey]);

  const add = async (tvmazeId: number) => {
    setError("");
    try {
      const added = await addMyShow(apiKey, tvmazeId);
      setShows((list = []) => [added, ...list]);
    } catch (cause) {
      // 409: added in another tab, so reload the list.
      if (cause instanceof ApiError && cause.status === 409) setShows(await getMyShows(apiKey));
      else setError(ERRORS.ADD_FAILED);
    }
  };

  const update = async (id: number, changes: MyShowChanges) => {
    setError("");
    try {
      const updated = await updateMyShow(apiKey, id, changes);
      setShows((list) => list?.map((show) => (show.id === id ? updated : show)));
    } catch {
      setError(ERRORS.SAVE_FAILED);
    }
  };

  const remove = async (id: number) => {
    setError("");
    try {
      await deleteMyShow(apiKey, id);
      setShows((list) => list?.filter((show) => show.id !== id));
    } catch {
      setError(ERRORS.SAVE_FAILED);
    }
  };

  // Used after tags change: they are part of every entry.
  const reload = async () => setShows(await getMyShows(apiKey));

  // Replaces one entry with the version returned by the API.
  const replace = (updated: MyShow) =>
    setShows((list) => list?.map((show) => (show.id === updated.id ? updated : show)));

  return { shows, error, add, update, remove, reload, replace };
}
