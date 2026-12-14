import type { Tag } from "@/types/tag";

export type ShowStatus = "planned" | "watching" | "finished" | "dropped";

export type MyShow = {
  id: number;
  tvmazeId: number;
  title: string;
  status: ShowStatus;
  rating: number | null;
  image: string | null;
  tags: Tag[];
  createdAt: string;
};

export type MyShowChanges = { status?: ShowStatus; rating?: number | null };

export type ListFilters = {
  status: ShowStatus | "";
  tagId: number | "";
  sort: "created" | "title" | "rating";
  order: "asc" | "desc";
};
