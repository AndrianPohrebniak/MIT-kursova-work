import type { Show } from "@/types/show";

// "2017 · Drama, Mystery"
export const formatShowMeta = ({ premiered, genres }: Show) =>
  [premiered?.slice(0, 4), genres.join(", ")].filter(Boolean).join(" · ");
