import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, test } from 'node:test';
import { createApiKey } from '../src/lib/apiKeys.js';
import { createApp } from '../src/app.js';
import { openDb } from '../src/lib/db.js';

const db = openDb(':memory:');
const key = createApiKey(db, 'test');
const server = createApp(db, 'http://localhost:3000').listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

after(() => {
  server.close();
  db.close();
});

test('service endpoints are public', async () => {
  assert.equal((await fetch(`${url}/health`)).status, 200);
  assert.equal((await fetch(`${url}/version`)).status, 200);

  const about = (await (await fetch(`${url}/about`)).json()) as { author: { fullName: string } };
  assert.equal(about.author.fullName, 'Погребняк Андріан');
});

test('rejects a missing or wrong key', async () => {
  assert.equal((await fetch(`${url}/anything`)).status, 401);
  const wrong = await fetch(`${url}/anything`, { headers: { 'X-API-Key': 'wrong' } });
  assert.equal(wrong.status, 401);
});

test('lets a valid key through', async () => {
  // 404, not 401: the key passed, the route does not exist.
  const response = await fetch(`${url}/anything`, { headers: { 'X-API-Key': key } });
  assert.equal(response.status, 404);
});

test('returns the name of the key owner', async () => {
  const response = await fetch(`${url}/me`, { headers: { 'X-API-Key': key } });
  assert.equal(((await response.json()) as { name: string }).name, 'test');
});

test('preflight works without a key', async () => {
  const response = await fetch(`${url}/me`, { method: 'OPTIONS' });
  assert.equal(response.status, 204);
  assert.match(response.headers.get('access-control-allow-headers') ?? '', /X-API-Key/);
});
