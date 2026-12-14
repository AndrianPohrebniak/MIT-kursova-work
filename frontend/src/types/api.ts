export type Me = { name: string };

export type Show = {
  tvmazeId: number;
  title: string;
  premiered: string | null;
  status: string;
  genres: string[];
  image: string | null;
};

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

export type Note = { id: number; text: string; createdAt: string };

export type Tag = { id: number; name: string };
export type TagWithCount = Tag & { showCount: number };

export type ListFilters = {
  status: ShowStatus | "";
  tagId: number | "";
  sort: "created" | "title" | "rating";
  order: "asc" | "desc";
};
