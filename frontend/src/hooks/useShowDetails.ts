"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { getShowDetails } from "@/lib/api/shows/get";
import type { ShowDetails } from "@/types/showDetails";

export function useShowDetails(apiKey: string, tvmazeId: number) {
  const [show, setShow] = useState<ShowDetails>();
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getShowDetails(apiKey, tvmazeId)
      .then((data) => {
        if (!ignore) setShow(data);
      })
      .catch(() => {
        if (!ignore) setError(ERRORS.DETAILS_FAILED);
      });

    return () => {
      ignore = true;
    };
  }, [apiKey, tvmazeId]);

  return { show, error };
}
