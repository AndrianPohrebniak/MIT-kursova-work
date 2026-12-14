import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, test } from 'node:test';
import { createApp } from '../src/app.js';
import { createApiKey } from '../src/lib/apiKeys.js';
import { openDb } from '../src/lib/db.js';
import { addMyShow } from '../src/lib/myShows/create.js';

const db = openDb(':memory:');
const key = createApiKey(db, 'first');
const otherKey = createApiKey(db, 'second');
addMyShow(db, 1, { tvmazeId: 1, title: 'Dark', status: 'planned' });
const server = createApp(db, 'http://localhost:3000').listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

const call = (apiKey: string, path: string, method = 'GET', body?: object) =>
  fetch(`${url}${path}`, {
    method,
    headers: { 'X-API-Key': apiKey, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });

after(() => {
  server.close();
  db.close();
});

test('adds, lists and edits a note', async () => {
  assert.equal((await call(key, '/my-shows/1/notes', 'POST', { text: ' Good ' })).status, 201);
  const notes = (await (await call(key, '/my-shows/1/notes')).json()) as { text: string }[];
  assert.deepEqual(notes.map((note) => note.text), ['Good']);

  assert.equal((await call(key, '/notes/1', 'PATCH', { text: 'Great' })).status, 200);
});

test('rejects an empty or too long text', async () => {
  assert.equal((await call(key, '/my-shows/1/notes', 'POST', { text: '  ' })).status, 400);
  assert.equal((await call(key, '/notes/1', 'PATCH', { text: 'a'.repeat(1001) })).status, 400);
});

test('hides notes from another key', async () => {
  assert.equal((await call(otherKey, '/my-shows/1/notes')).status, 404);
  assert.equal((await call(otherKey, '/my-shows/1/notes', 'POST', { text: 'x' })).status, 404);
  assert.equal((await call(otherKey, '/notes/1', 'PATCH', { text: 'x' })).status, 404);
  assert.equal((await call(otherKey, '/notes/1', 'DELETE')).status, 404);
});

test('deletes a note', async () => {
  assert.equal((await call(key, '/notes/1', 'DELETE')).status, 204);
  assert.equal((await call(key, '/notes/1', 'DELETE')).status, 404);
});
