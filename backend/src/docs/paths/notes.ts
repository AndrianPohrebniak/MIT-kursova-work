import { array, body, operation, pathParam, schema } from '../helpers.js';

const text = body({ text: { type: 'string', maxLength: 1000 } }, ['text']);
const myShowId = pathParam('id', 'Id in my list');
const noteId = pathParam('noteId', 'Note id');

export const notesPaths = {
  '/my-shows/{id}/notes': {
    get: operation('Private notes of a series', {
      tag: 'Notes',
      params: [myShowId],
      ok: { status: '200', description: 'Notes', schema: array('Note') },
      errors: ['404'],
    }),
    post: operation('Add a note', {
      tag: 'Notes',
      params: [myShowId],
      requestBody: text,
      ok: { status: '201', description: 'Created note', schema: schema('Note') },
      errors: ['400', '404'],
    }),
  },
  '/notes/{noteId}': {
    patch: operation('Edit a note', {
      tag: 'Notes',
      params: [noteId],
      requestBody: text,
      ok: { status: '200', description: 'Updated note', schema: schema('Note') },
      errors: ['400', '404'],
    }),
    delete: operation('Delete a note', {
      tag: 'Notes',
      params: [noteId],
      ok: { status: '204', description: 'Deleted' },
      errors: ['404'],
    }),
  },
};
