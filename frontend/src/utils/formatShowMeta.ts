import type { Show } from "@/types/api";

// "2017 · Drama, Mystery"
export const formatShowMeta = ({ premiered, genres }: Show) =>
  [premiered?.slice(0, 4), genres.join(", ")].filter(Boolean).join(" · ");
