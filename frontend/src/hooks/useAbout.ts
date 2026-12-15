"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { getAbout } from "@/lib/api/about/get";
import type { About } from "@/types/about";

export function useAbout(apiKey: string) {
  const [about, setAbout] = useState<About>();
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getAbout(apiKey)
      .then((data) => {
        if (!ignore) setAbout(data);
      })
      .catch(() => {
        if (!ignore) setError(ERRORS.ABOUT_FAILED);
      });

    return () => {
      ignore = true;
    };
  }, [apiKey]);

  return { about, error };
}
