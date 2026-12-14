// SQLite stores UTC as "2026-12-14 15:25:49".
export const formatDate = (value: string) =>
  new Date(`${value.replace(" ", "T")}Z`).toLocaleDateString("uk-UA");
