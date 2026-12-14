"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { getStats } from "@/lib/api/stats/get";
import type { Stats } from "@/types/stats";

export function useStats(apiKey: string) {
  const [stats, setStats] = useState<Stats>();
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getStats(apiKey)
      .then((data) => {
        if (!ignore) setStats(data);
      })
      .catch(() => {
        if (!ignore) setError(ERRORS.STATS_FAILED);
      });

    return () => {
      ignore = true;
    };
  }, [apiKey]);

  return { stats, error };
}
