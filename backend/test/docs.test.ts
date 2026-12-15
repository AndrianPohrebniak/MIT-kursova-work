import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, test } from 'node:test';
import { createApp } from '../src/app.js';
import { openApi } from '../src/docs/openapi.js';
import { openDb } from '../src/lib/db.js';

const db = openDb(':memory:');
const server = createApp(db, 'http://localhost:3000').listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

after(() => {
  server.close();
  db.close();
});

test('serves the docs page and the spec without a key', async () => {
  const page = await fetch(`${url}/docs`);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /swagger-ui/);

  const spec = (await (await fetch(`${url}/openapi.json`)).json()) as typeof openApi;
  assert.equal(spec.openapi, '3.1.0');
});

test('documents every endpoint', () => {
  const operations = Object.values(openApi.paths).flatMap((path) => Object.keys(path));
  assert.equal(operations.length, 26); // 23 with a key, plus /health, /version and /about
});
