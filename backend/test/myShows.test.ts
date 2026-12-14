import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, mock, test } from 'node:test';
import { createApiKey } from '../src/lib/apiKeys.js';
import { createApp } from '../src/app.js';
import { openDb } from '../src/lib/db.js';

const db = openDb(':memory:');
const key = createApiKey(db, 'first');
const otherKey = createApiKey(db, 'second');
const server = createApp(db, 'http://localhost:3000').listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

// Only TVMaze is faked: show 1 exists, everything else does not.
const realFetch = globalThis.fetch;
mock.method(globalThis, 'fetch', (input: string | URL | Request, init?: RequestInit) => {
  if (!String(input).startsWith('https://api.tvmaze.com')) return realFetch(input, init);
  const show = { id: 1, name: 'Dark', premiered: null, status: 'Ended', genres: [], image: null };
  return Promise.resolve(
    String(input).endsWith('/shows/1') ? Response.json(show) : new Response(null, { status: 404 }),
  );
});

const add = (body: string) =>
  fetch(`${url}/my-shows`, {
    method: 'POST',
    headers: { 'X-API-Key': key, 'Content-Type': 'application/json' },
    body,
  });
const list = async (apiKey: string, query = '') => {
  const response = await fetch(`${url}/my-shows${query}`, { headers: { 'X-API-Key': apiKey } });
  return response.json() as Promise<{ title: string }[]>;
};

after(() => {
  server.close();
  db.close();
});

test('adds a show once, with the title from TVMaze', async () => {
  const response = await add('{"tvmazeId":1,"title":"Fake"}');
  assert.equal(response.status, 201);
  assert.equal(((await response.json()) as { title: string }).title, 'Dark');
  assert.equal((await add('{"tvmazeId":1}')).status, 409);
});

test('each key sees only its own list', async () => {
  assert.equal((await list(key)).length, 1);
  assert.equal((await list(otherKey)).length, 0);
});

test('filters by status', async () => {
  assert.equal((await list(key, '?status=planned')).length, 1);
  assert.equal((await list(key, '?status=watching')).length, 0);
});

test('rejects bad input', async () => {
  assert.equal((await add('{"tvmazeId":"1"}')).status, 400);
  assert.equal((await add('{"tvmazeId":1,"status":"nope"}')).status, 400);
  assert.equal((await add('{broken')).status, 400);
  assert.equal((await add('{"tvmazeId":2}')).status, 404);
});

const call = (apiKey: string, path: string, method = 'GET', body?: object) =>
  fetch(`${url}/my-shows/${path}`, {
    method,
    headers: { 'X-API-Key': apiKey, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });

test('reads and updates one entry', async () => {
  assert.equal((await call(key, '1')).status, 200);

  const updated = await call(key, '1', 'PATCH', { status: 'watching', rating: 9 });
  const show = (await updated.json()) as { status: string; rating: number };
  assert.deepEqual([show.status, show.rating], ['watching', 9]);

  assert.equal((await call(key, '1', 'PATCH', { rating: 11 })).status, 400);
  assert.equal((await call(key, '1', 'PATCH', {})).status, 400);
});

test('hides entries of another key, then deletes', async () => {
  assert.equal((await call(otherKey, '1')).status, 404);
  assert.equal((await call(otherKey, '1', 'PATCH', { rating: 1 })).status, 404);
  assert.equal((await call(otherKey, '1', 'DELETE')).status, 404);
  assert.equal((await call(key, '1', 'DELETE')).status, 204);
  assert.equal((await call(key, '1')).status, 404);
});
