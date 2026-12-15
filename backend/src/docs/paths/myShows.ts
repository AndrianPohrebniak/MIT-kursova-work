import { array, body, operation, pathParam, queryParam, schema } from '../helpers.js';

const id = pathParam('id', 'Id in my list');
const status = { type: 'string', enum: ['planned', 'watching', 'finished', 'dropped'] };

export const myShowsPaths = {
  '/my-shows': {
    get: operation('My list, with filters and sorting', {
      tag: 'My shows',
      params: [
        queryParam('status', 'Only this status', status),
        queryParam('tag', 'Only shows with this tag id', { type: 'integer' }),
        queryParam('sort', 'Sort by', { type: 'string', enum: ['created', 'title', 'rating'], default: 'created' }),
        queryParam('order', 'Direction', { type: 'string', enum: ['asc', 'desc'], default: 'desc' }),
      ],
      ok: { status: '200', description: 'My series', schema: array('MyShow') },
      errors: ['400'],
    }),
    post: operation('Add a series (title comes from TVMaze)', {
      tag: 'My shows',
      requestBody: body({ tvmazeId: { type: 'integer' }, status }, ['tvmazeId']),
      ok: { status: '201', description: 'Added', schema: schema('MyShow') },
      errors: ['400', '404', '409', '502'],
    }),
  },
  '/my-shows/{id}': {
    get: operation('One series from my list', {
      tag: 'My shows',
      params: [id],
      ok: { status: '200', description: 'Series', schema: schema('MyShow') },
      errors: ['404'],
    }),
    patch: operation('Change status or rating (null clears the rating)', {
      tag: 'My shows',
      params: [id],
      requestBody: body({ status, rating: { type: ['integer', 'null'], minimum: 1, maximum: 10 } }),
      ok: { status: '200', description: 'Updated', schema: schema('MyShow') },
      errors: ['400', '404'],
    }),
    delete: operation('Remove from my list', {
      tag: 'My shows',
      params: [id],
      ok: { status: '204', description: 'Removed' },
      errors: ['404'],
    }),
  },
  '/my-shows/{id}/tags/{tagId}': {
    put: operation('Attach a tag', {
      tag: 'Tags',
      params: [id, pathParam('tagId', 'Tag id')],
      ok: { status: '200', description: 'Series with its tags', schema: schema('MyShow') },
      errors: ['404'],
    }),
    delete: operation('Detach a tag', {
      tag: 'Tags',
      params: [id, pathParam('tagId', 'Tag id')],
      ok: { status: '200', description: 'Series with its tags', schema: schema('MyShow') },
      errors: ['404'],
    }),
  },
};
