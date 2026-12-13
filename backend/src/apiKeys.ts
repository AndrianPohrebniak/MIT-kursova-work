import { createHash, randomBytes } from 'node:crypto';
import type { Db } from './db.js';

export const hashKey = (key: string) => createHash('sha256').update(key).digest('hex');

// The raw key is returned once. Only its hash is stored.
export function createApiKey(db: Db, name: string): string {
  const key = randomBytes(32).toString('hex');
  db.prepare('INSERT INTO api_keys (name, key_hash) VALUES (?, ?)').run(name, hashKey(key));
  return key;
}
