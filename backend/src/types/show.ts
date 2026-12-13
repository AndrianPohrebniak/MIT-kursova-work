// Only the TVMaze fields we use.
export type TvmazeShow = {
  id: number;
  name: string;
  premiered: string | null;
  status: string;
  genres: string[];
  image: { medium: string } | null;
};

export type Show = {
  tvmazeId: number;
  title: string;
  premiered: string | null;
  status: string;
  genres: string[];
  image: string | null;
};
