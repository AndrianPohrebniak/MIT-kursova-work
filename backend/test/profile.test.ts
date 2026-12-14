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
addMyShow(db, 1, { tvmazeId: 1, title: 'Dark', status: 'watching' });
const server = createApp(db, 'http://localhost:3000').listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

const call = async (apiKey: string, path: string, body?: object) => {
  const response = await fetch(`${url}${path}`, {
    method: body ? 'PATCH' : 'GET',
    headers: { 'X-API-Key': apiKey, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  return { status: response.status, data: (await response.json()) as Record<string, unknown> };
};

after(() => {
  server.close();
  db.close();
});

test('updates only the sent fields', async () => {
  await call(key, '/me', { email: 'a@b.co', phone: '+380 50 123 4567' });
  const { data } = await call(key, '/me', { name: 'Ann', city: 'Lviv' });
  assert.deepEqual(data, {
    name: 'Ann',
    email: 'a@b.co',
    phone: '+380 50 123 4567',
    city: 'Lviv',
    about: '',
  });
  assert.equal((await call(otherKey, '/me')).data.email, '');
});

test('falls back to the key name when the name is cleared', async () => {
  assert.equal((await call(key, '/me', { name: '' })).data.name, 'first');
});

test('rejects bad profile data', async () => {
  for (const body of [{ email: 'nope' }, { phone: 'abc' }, { name: 'a'.repeat(51) }, {}]) {
    assert.equal((await call(key, '/me', body)).status, 400);
  }
});

test('counts statistics per key', async () => {
  const { data } = await call(key, '/stats');
  assert.equal(data.shows, 1);
  assert.deepEqual(data.byStatus, { planned: 0, watching: 1, finished: 0, dropped: 0 });
  assert.equal((await call(otherKey, '/stats')).data.shows, 0);
});
