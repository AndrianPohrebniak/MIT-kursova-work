import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createApiKey } from '../src/lib/apiKeys.js';
import { openDb } from '../src/lib/db.js';
import { createComment } from '../src/services/comments/create.js';
import { addShowToList } from '../src/services/myShows/addToList.js';
import { AppError } from '../src/utils/AppError.js';

const db = openDb(':memory:');
createApiKey(db, 'a');
const apiKeyId = 1; // the first key in an empty database

mock.method(globalThis, 'fetch', (input: string | URL | Request) => {
  const exists = new URL(String(input)).pathname === '/shows/1';
  const show = { id: 1, name: 'Dark', premiered: null, status: 'Ended', genres: [], image: null };
  return Promise.resolve(exists ? Response.json(show) : new Response(null, { status: 404 }));
});

const failsWith = (status: number) => (error: unknown) =>
  error instanceof AppError && error.status === status;

test('adds a show once, without HTTP', async () => {
  const myShow = await addShowToList(db, apiKeyId, 1, 'watching');
  assert.equal(myShow.title, 'Dark');
  await assert.rejects(addShowToList(db, apiKeyId, 1, 'planned'), failsWith(409));
  await assert.rejects(addShowToList(db, apiKeyId, 2, 'planned'), failsWith(404));
});

test('comments only on shows that exist', async () => {
  assert.equal((await createComment(db, apiKeyId, 1, 'Great')).text, 'Great');
  await assert.rejects(createComment(db, apiKeyId, 2, 'x'), failsWith(404));
});
