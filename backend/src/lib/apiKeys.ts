import { randomBytes } from 'node:crypto';
import { hashKey } from '../utils/hashKey.js';
import type { Db } from './db.js';

// The raw key is returned once. Only its hash is stored.
export function createApiKey(db: Db, name: string): string {
  const key = randomBytes(32).toString('hex');
  db.prepare('INSERT INTO api_keys (name, key_hash) VALUES (?, ?)').run(name, hashKey(key));
  return key;
}
