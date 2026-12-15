import { array, body, operation, pathParam, queryParam, schema } from '../helpers.js';

const tvmazeId = pathParam('id', 'TVMaze show id');

export const showsPaths = {
  '/shows/search': {
    get: operation('Search series in TVMaze', {
      tag: 'Shows',
      params: [queryParam('q', 'Search text, up to 100 characters', { type: 'string' }, true)],
      ok: { status: '200', description: 'Found series', schema: array('Show') },
      errors: ['400', '502'],
    }),
  },
  '/shows/popular': {
    get: operation('Popular series (a fixed list, cached for an hour)', {
      tag: 'Shows',
      ok: { status: '200', description: 'Popular series', schema: array('Show') },
      errors: ['502'],
    }),
  },
  '/shows/{id}': {
    get: operation('Full info: summary, cast, TVMaze and IMDb ratings', {
      tag: 'Shows',
      params: [tvmazeId],
      ok: { status: '200', description: 'Show details', schema: schema('ShowDetails') },
      errors: ['400', '404', '502'],
    }),
  },
  '/shows/{id}/comments': {
    get: operation('Comments of all users for a show', {
      tag: 'Comments',
      params: [tvmazeId],
      ok: { status: '200', description: 'Newest first', schema: array('Comment') },
    }),
    post: operation('Leave a comment', {
      tag: 'Comments',
      params: [tvmazeId],
      requestBody: body({ text: { type: 'string', maxLength: 1000 } }, ['text']),
      ok: { status: '201', description: 'Created comment', schema: schema('Comment') },
      errors: ['400', '404', '502'],
    }),
  },
  '/comments/{commentId}': {
    delete: operation('Delete my comment', {
      tag: 'Comments',
      params: [pathParam('commentId', 'Comment id')],
      ok: { status: '204', description: 'Deleted' },
      errors: ['404'],
    }),
  },
};
