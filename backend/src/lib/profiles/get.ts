import type { Profile } from '../../types/profile.js';
import type { Db } from '../db.js';

// The name of the API key is the default profile name.
export function getProfile(db: Db, apiKeyId: number): Profile {
  return db
    .prepare<[number], Profile>(
      `SELECT COALESCE(NULLIF(p.name, ''), k.name) AS name,
         COALESCE(p.email, '') AS email, COALESCE(p.phone, '') AS phone,
         COALESCE(p.city, '') AS city, COALESCE(p.about, '') AS about
       FROM api_keys k LEFT JOIN profiles p ON p.api_key_id = k.id
       WHERE k.id = ?`,
    )
    .get(apiKeyId) as Profile;
}
