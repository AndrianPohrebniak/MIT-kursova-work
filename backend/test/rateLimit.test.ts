import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, mock, test } from 'node:test';
import { createApp } from '../src/app.js';
import { createApiKey } from '../src/lib/apiKeys.js';
import { openDb } from '../src/lib/db.js';

const log = mock.method(console, 'log', () => {});
const db = openDb(':memory:');
const key = createApiKey(db, 'first');
const otherKey = createApiKey(db, 'second');
const server = createApp(db, 'http://localhost:3000', 2).listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

const get = (apiKey: string, path = '/me') => fetch(`${url}${path}`, { headers: { 'X-API-Key': apiKey } });

after(() => {
  server.close();
  db.close();
});

test('limits each key separately and answers 429', async () => {
  assert.equal((await get(key)).status, 200);
  assert.equal((await get(key)).headers.get('X-RateLimit-Remaining'), '0');

  const blocked = await get(key);
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get('Retry-After')) > 0);

  assert.equal((await get(otherKey)).status, 200);
  assert.equal((await get(key, '/health')).status, 200); // service endpoints are not limited
});

test('allows requests again in the next window', async () => {
  mock.method(Date, 'now', () => new Date('2100-01-01').getTime());
  assert.equal((await get(key)).status, 200);
  mock.restoreAll();
});

test('logs who called what, without the key', () => {
  const lines = log.mock.calls.map((call) => String(call.arguments[0]));
  assert.ok(lines.some((line) => /key=1:first GET \/me 429/.test(line)));
  assert.ok(lines.every((line) => !line.includes(key)));
});
