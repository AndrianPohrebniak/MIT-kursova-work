import type { Profile } from '../../types/profile.js';
import type { Db } from '../db.js';
import { getProfile } from './get.js';

export function saveProfile(db: Db, apiKeyId: number, changes: Partial<Profile>): Profile {
  const profile = { ...getProfile(db, apiKeyId), ...changes };
  db.prepare(
    `INSERT OR REPLACE INTO profiles (api_key_id, name, email, phone, city, about)
     VALUES (@apiKeyId, @name, @email, @phone, @city, @about)`,
  ).run({ apiKeyId, ...profile });
  return getProfile(db, apiKeyId);
}
