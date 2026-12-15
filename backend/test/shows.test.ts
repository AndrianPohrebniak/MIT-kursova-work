import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, mock, test } from 'node:test';
import { createApiKey } from '../src/lib/apiKeys.js';
import { createApp } from '../src/app.js';
import { openDb } from '../src/lib/db.js';

const db = openDb(':memory:');
const key = createApiKey(db, 'test');
const server = createApp(db, 'http://localhost:3000').listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

// Only TVMaze is faked. Requests to our own server stay real.
const realFetch = globalThis.fetch;
let tvmazeResponse = () => Response.json([]);
mock.method(globalThis, 'fetch', (input: string | URL | Request, init?: RequestInit) =>
  String(input).startsWith('https://api.tvmaze.com')
    ? Promise.resolve(tvmazeResponse())
    : realFetch(input, init),
);

const search = (query: string) =>
  fetch(`${url}/shows/search${query}`, { headers: { 'X-API-Key': key } });

after(() => {
  server.close();
  db.close();
});

test('returns shows from TVMaze', async () => {
  const show = { id: 1, name: 'Dark', premiered: '2017-12-01', status: 'Ended', genres: ['Drama'], image: null };
  tvmazeResponse = () => Response.json([{ show }]);

  const response = await search('?q=dark');
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), [
    { tvmazeId: 1, title: 'Dark', premiered: '2017-12-01', status: 'Ended', genres: ['Drama'], image: null },
  ]);
});

test('requires a query', async () => {
  assert.equal((await search('')).status, 400);
});

test('returns 502 when TVMaze fails', async () => {
  tvmazeResponse = () => new Response(null, { status: 500 });
  assert.equal((await search('?q=dark')).status, 502);
});

// The failing case goes first: a complete list is cached for an hour.
test('popular: returns 502 when TVMaze fails for every show', async () => {
  tvmazeResponse = () => new Response(null, { status: 500 });
  const response = await fetch(`${url}/shows/popular`, { headers: { 'X-API-Key': key } });
  assert.equal(response.status, 502);
});

test('popular: returns the fixed list', async () => {
  const show = { id: 1, name: 'Dark', premiered: '2017-12-01', status: 'Ended', genres: ['Drama'], image: null };
  tvmazeResponse = () => Response.json(show);

  const response = await fetch(`${url}/shows/popular`, { headers: { 'X-API-Key': key } });
  assert.equal(response.status, 200);
  const shows = (await response.json()) as { title: string }[];
  assert.equal(shows.length, 20);
  assert.equal(shows[0]?.title, 'Dark');
});
