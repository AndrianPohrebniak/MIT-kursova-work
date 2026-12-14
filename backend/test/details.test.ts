import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, mock, test } from 'node:test';
import { createApp } from '../src/app.js';
import { createApiKey } from '../src/lib/apiKeys.js';
import { openDb } from '../src/lib/db.js';

delete process.env.OMDB_API_KEY;
const db = openDb(':memory:');
const key = createApiKey(db, 'first');
const otherKey = createApiKey(db, 'second');
const server = createApp(db, 'http://localhost:3000').listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

const show = {
  id: 1, name: 'Dark', premiered: '2017-12-01', status: 'Ended', genres: [], image: null,
  summary: '<p>A <b>family</b> saga &amp; more</p>', language: 'German', averageRuntime: 56,
  ended: null, officialSite: null, rating: { average: 8.2 }, network: null,
  webChannel: { name: 'Netflix' }, externals: { imdb: 'tt5753856' },
  _embedded: { cast: [{ person: { id: 7, name: 'Louis', image: null }, character: { name: 'Jonas' } }] },
};
const realFetch = globalThis.fetch;
mock.method(globalThis, 'fetch', (input: string | URL | Request, init?: RequestInit) => {
  if (!String(input).startsWith('https://api.tvmaze.com')) return realFetch(input, init);
  const exists = new URL(String(input)).pathname === '/shows/1';
  return Promise.resolve(exists ? Response.json(show) : new Response(null, { status: 404 }));
});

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

test('returns details as plain text, without IMDb rating when OMDb is off', async () => {
  const data = (await (await call(key, '/shows/1')).json()) as Record<string, unknown>;
  assert.equal(data.summary, 'A family saga & more');
  assert.equal(data.channel, 'Netflix');
  assert.equal(data.imdbRating, null);
  assert.deepEqual(data.cast, [{ id: 7, name: 'Louis', character: 'Jonas', image: null }]);
  assert.equal((await call(key, '/shows/2')).status, 404);
  assert.equal((await call(key, '/shows/abc')).status, 400);
});

test('shows comments to every key, only the author can delete', async () => {
  assert.equal((await call(key, '/shows/1/comments', 'POST', { text: 'Great' })).status, 201);
  assert.equal((await call(key, '/shows/1/comments', 'POST', { text: ' ' })).status, 400);
  assert.equal((await call(key, '/shows/2/comments', 'POST', { text: 'x' })).status, 404);

  const seen = (await (await call(otherKey, '/shows/1/comments')).json()) as object[];
  assert.partialDeepStrictEqual(seen, [{ author: 'first', text: 'Great', isMine: false }]);

  assert.equal((await call(otherKey, '/comments/1', 'DELETE')).status, 404);
  assert.equal((await call(key, '/comments/1', 'DELETE')).status, 204);
});
