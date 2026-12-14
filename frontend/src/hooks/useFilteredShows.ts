"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { getMyShows } from "@/lib/api/myShows/list";
import type { ListFilters, MyShow } from "@/types/myShow";

// The API does the filtering and sorting. A change in `shows` triggers a new request.
export function useFilteredShows(apiKey: string, filters: ListFilters, shows?: MyShow[]) {
  const [visible, setVisible] = useState<MyShow[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getMyShows(apiKey, filters)
      .then((list) => {
        if (ignore) return;
        setVisible(list);
        setError("");
      })
      .catch(() => {
        if (!ignore) setError(ERRORS.LIST_FAILED);
      });

    return () => {
      ignore = true;
    };
  }, [apiKey, filters, shows]);

  return { visible, error };
}
