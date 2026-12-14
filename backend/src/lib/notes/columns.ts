export const COLUMNS = 'id, text, created_at AS createdAt';
// A note belongs to the key that owns its show.
export const OWNED = `my_show_id IN (SELECT id FROM my_shows WHERE api_key_id = @apiKeyId)`;
