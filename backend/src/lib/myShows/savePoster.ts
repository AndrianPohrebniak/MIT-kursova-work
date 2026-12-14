import type { Db } from '../db.js';

export function savePoster(db: Db, tvmazeId: number, url: string): void {
  db.prepare('INSERT OR REPLACE INTO posters (tvmaze_id, url) VALUES (?, ?)').run(tvmazeId, url);
}
