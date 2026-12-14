import type { MyShow } from '../../types/myShow.js';

export const COLUMNS = `id, tvmaze_id AS tvmazeId, title, status, rating, created_at AS createdAt,
  (SELECT url FROM posters WHERE posters.tvmaze_id = my_shows.tvmaze_id) AS image,
  (SELECT json_group_array(json_object('id', tags.id, 'name', tags.name))
   FROM my_show_tags JOIN tags ON tags.id = my_show_tags.tag_id
   WHERE my_show_tags.my_show_id = my_shows.id) AS tags`;

// SQLite returns the tags as a JSON string.
export type Row = Omit<MyShow, 'tags'> & { tags: string };

export const toMyShow = (row: Row | undefined): MyShow | undefined =>
  row && { ...row, tags: JSON.parse(row.tags) as MyShow['tags'] };
