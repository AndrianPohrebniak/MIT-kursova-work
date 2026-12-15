"use client";

import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { RATE_LIMITED_EVENT } from "@/constants/events";

// Explains a 429 from any request in one place.
export function RateLimitNotice() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const show = () => setIsOpen(true);
    window.addEventListener(RATE_LIMITED_EVENT, show);
    return () => window.removeEventListener(RATE_LIMITED_EVENT, show);
  }, []);

  return (
    <Snackbar open={isOpen} autoHideDuration={6000} onClose={() => setIsOpen(false)}>
      <Alert severity="warning" variant="filled">
        {ERRORS.RATE_LIMITED}
      </Alert>
    </Snackbar>
  );
}
