"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { getPopularShows } from "@/lib/api/shows/popular";
import type { Show } from "@/types/show";

export function usePopularShows(apiKey: string) {
  const [shows, setShows] = useState<Show[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getPopularShows(apiKey)
      .then((data) => {
        if (!ignore) setShows(data);
      })
      .catch(() => {
        if (!ignore) setError(ERRORS.POPULAR_FAILED);
      });

    return () => {
      ignore = true;
    };
  }, [apiKey]);

  return { shows, error };
}
