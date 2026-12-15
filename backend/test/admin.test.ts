import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, mock, test } from 'node:test';
import { createApp } from '../src/app.js';
import { createApiKey } from '../src/lib/apiKeys.js';
import { openDb } from '../src/lib/db.js';

mock.method(console, 'log', () => {});
const db = openDb(':memory:');
const key = createApiKey(db, 'first');
createApiKey(db, 'second');

const listen = (adminKey?: string) => {
  const server = createApp(db, 'http://localhost:3000', 100, adminKey).listen(0, '127.0.0.1');
  return new Promise<{ url: string; close: () => void }>((resolve) =>
    server.once('listening', () =>
      resolve({ url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, close: () => server.close() }),
    ),
  );
};
const on = await listen('secret-admin-key');
const off = await listen();

after(() => {
  on.close();
  off.close();
  db.close();
});

const logs = (query = '', adminKey = 'secret-admin-key') =>
  fetch(`${on.url}/admin/logs${query}`, { headers: { 'X-Admin-Key': adminKey } });

test('is off without ADMIN_KEY', async () => {
  assert.equal((await fetch(`${off.url}/admin/logs`, { headers: { 'X-Admin-Key': 'x' } })).status, 404);
});

test('rejects a missing, wrong or API key', async () => {
  assert.equal((await fetch(`${on.url}/admin/logs`)).status, 401);
  assert.equal((await logs('', 'wrong')).status, 401);
  const withApiKey = await fetch(`${on.url}/admin/logs`, { headers: { 'X-Admin-Key': key } });
  assert.equal(withApiKey.status, 401);
});

test('shows who called what, without the key itself', async () => {
  await fetch(`${on.url}/me`, { headers: { 'X-API-Key': key } });
  await fetch(`${on.url}/me`, { headers: { 'X-API-Key': 'wrong' } });

  const text = await (await logs()).text();
  assert.ok(!text.includes(key));
  const rows = JSON.parse(text) as { keyName: string | null; method: string; path: string; status: number }[];
  assert.ok(rows.some((row) => row.keyName === 'first' && row.path === '/me' && row.status === 200));
  assert.ok(rows.some((row) => row.keyName === null && row.status === 401));
});

test('filters and limits the rows', async () => {
  const byKey = (await (await logs('?key=first')).json()) as { keyName: string }[];
  assert.ok(byKey.length > 0 && byKey.every((row) => row.keyName === 'first'));

  const byStatus = (await (await logs('?status=401')).json()) as { status: number }[];
  assert.ok(byStatus.length > 0 && byStatus.every((row) => row.status === 401));

  assert.equal(((await (await logs('?limit=1')).json()) as unknown[]).length, 1);
  assert.equal((await logs('?limit=0')).status, 400);
  assert.equal((await logs('?limit=501')).status, 400);
  assert.equal((await logs('?method=TRACE')).status, 400);
});
