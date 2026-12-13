"use client";

import { useSyncExternalStore } from "react";
import { API_KEY_STORAGE } from "@/constants/storage";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setApiKey(key: string) {
  if (key) localStorage.setItem(API_KEY_STORAGE, key);
  else localStorage.removeItem(API_KEY_STORAGE);
  listeners.forEach((listener) => listener());
}

export function useApiKey() {
  return useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(API_KEY_STORAGE) ?? "",
    () => "", // no localStorage during prerender
  );
}
