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
addMyShow(db, 1, { tvmazeId: 1, title: 'Zorro', status: 'planned' });
addMyShow(db, 1, { tvmazeId: 2, title: 'arrow', status: 'watching' });
const server = createApp(db, 'http://localhost:3000').listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

const call = (apiKey: string, path: string, method = 'GET', body?: object) =>
  fetch(`${url}${path}`, {
    method,
    headers: { 'X-API-Key': apiKey, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
const titles = async (query: string) => {
  const shows = (await (await call(key, `/my-shows${query}`)).json()) as { title: string }[];
  return shows.map((show) => show.title);
};

after(() => {
  server.close();
  db.close();
});

test('creates a tag once', async () => {
  assert.equal((await call(key, '/tags', 'POST', { name: 'drama' })).status, 201);
  assert.equal((await call(key, '/tags', 'POST', { name: 'Drama' })).status, 409);
  assert.equal((await call(key, '/tags', 'POST', { name: ' ' })).status, 400);
});

test('attaches a tag and filters by it', async () => {
  assert.equal((await call(key, '/my-shows/1/tags/1', 'PUT')).status, 200);
  assert.deepEqual(await titles('?tag=1'), ['Zorro']);
  const tags = await (await call(key, '/tags')).json();
  assert.deepEqual(tags, [{ id: 1, name: 'drama', showCount: 1 }]);
});

test('sorts the list', async () => {
  assert.deepEqual(await titles('?sort=title&order=asc'), ['arrow', 'Zorro']);
  assert.deepEqual(await titles(''), ['arrow', 'Zorro']);
  assert.deepEqual(await titles('?order=asc'), ['Zorro', 'arrow']);
  assert.equal((await call(key, '/my-shows?sort=id;DROP')).status, 400);
  assert.equal((await call(key, '/my-shows?tag=x')).status, 400);
});

test('hides tags from another key', async () => {
  assert.equal((await call(otherKey, '/tags/1', 'DELETE')).status, 404);
  assert.equal((await call(otherKey, '/my-shows/1/tags/1', 'PUT')).status, 404);
  assert.deepEqual(await (await call(otherKey, '/tags')).json(), []);
});

test('renames, detaches and deletes a tag', async () => {
  assert.equal((await call(key, '/tags/1', 'PATCH', { name: 'sci-fi' })).status, 200);
  assert.equal((await call(key, '/my-shows/1/tags/1', 'DELETE')).status, 200);
  assert.deepEqual(await titles('?tag=1'), []);
  assert.equal((await call(key, '/tags/1', 'DELETE')).status, 204);
});
