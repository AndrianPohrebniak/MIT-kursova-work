// Whitelist: values go into ORDER BY, so user input is never used directly.
export const SORT_COLUMNS = {
  created: 'id',
  title: 'title COLLATE NOCASE',
  rating: 'rating',
} as const;

export const SORT_ORDERS = { asc: 'ASC', desc: 'DESC' } as const;
