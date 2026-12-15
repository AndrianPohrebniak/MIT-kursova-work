import { array, body, operation, pathParam, schema } from '../helpers.js';

const name = body({ name: { type: 'string', maxLength: 30 } }, ['name']);
const tagId = pathParam('tagId', 'Tag id');

export const tagsPaths = {
  '/tags': {
    get: operation('My tags, with the number of series', {
      tag: 'Tags',
      ok: { status: '200', description: 'Tags', schema: array('TagWithCount') },
    }),
    post: operation('Create a tag', {
      tag: 'Tags',
      requestBody: name,
      ok: { status: '201', description: 'Created tag', schema: schema('Tag') },
      errors: ['400', '409'],
    }),
  },
  '/tags/{tagId}': {
    patch: operation('Rename a tag', {
      tag: 'Tags',
      params: [tagId],
      requestBody: name,
      ok: { status: '200', description: 'Renamed tag', schema: schema('Tag') },
      errors: ['400', '404', '409'],
    }),
    delete: operation('Delete a tag', {
      tag: 'Tags',
      params: [tagId],
      ok: { status: '204', description: 'Deleted' },
      errors: ['404'],
    }),
  },
};
