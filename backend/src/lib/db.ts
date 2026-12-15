import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import Database from 'better-sqlite3';

export type Db = Database.Database;

export function openDb(path: string): Db {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });

  const db = new Database(path);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE IF NOT EXISTS api_keys (
      id         INTEGER PRIMARY KEY,
      name       TEXT NOT NULL,
      key_hash   TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS my_shows (
      id         INTEGER PRIMARY KEY,
      api_key_id INTEGER NOT NULL REFERENCES api_keys(id) ON DELETE CASCADE,
      tvmaze_id  INTEGER NOT NULL,
      title      TEXT NOT NULL,
      status     TEXT NOT NULL DEFAULT 'planned'
                 CHECK (status IN ('planned', 'watching', 'finished', 'dropped')),
      rating     INTEGER CHECK (rating BETWEEN 1 AND 10),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (api_key_id, tvmaze_id)
    );

    CREATE TABLE IF NOT EXISTS notes (
      id         INTEGER PRIMARY KEY,
      my_show_id INTEGER NOT NULL REFERENCES my_shows(id) ON DELETE CASCADE,
      text       TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS tags (
      id         INTEGER PRIMARY KEY,
      api_key_id INTEGER NOT NULL REFERENCES api_keys(id) ON DELETE CASCADE,
      name       TEXT NOT NULL COLLATE NOCASE,
      UNIQUE (api_key_id, name)
    );

    CREATE TABLE IF NOT EXISTS my_show_tags (
      my_show_id INTEGER NOT NULL REFERENCES my_shows(id) ON DELETE CASCADE,
      tag_id     INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
      PRIMARY KEY (my_show_id, tag_id)
    );

    CREATE TABLE IF NOT EXISTS profiles (
      api_key_id INTEGER PRIMARY KEY REFERENCES api_keys(id) ON DELETE CASCADE,
      name       TEXT NOT NULL,
      email      TEXT NOT NULL,
      phone      TEXT NOT NULL,
      city       TEXT NOT NULL,
      about      TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS comments (
      id         INTEGER PRIMARY KEY,
      tvmaze_id  INTEGER NOT NULL,
      api_key_id INTEGER NOT NULL REFERENCES api_keys(id) ON DELETE CASCADE,
      text       TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS request_logs (
      id          INTEGER PRIMARY KEY,
      created_at  TEXT NOT NULL,
      api_key_id  INTEGER,
      key_name    TEXT,
      method      TEXT NOT NULL,
      path        TEXT NOT NULL,
      status      INTEGER NOT NULL,
      duration_ms INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS posters (
      tvmaze_id INTEGER PRIMARY KEY,
      url       TEXT NOT NULL
    );
  `);
  return db;
}
