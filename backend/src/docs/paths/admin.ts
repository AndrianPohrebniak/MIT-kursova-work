import { array, queryParam } from '../helpers.js';

const error = { $ref: '#/components/schemas/Error' };

export const adminPaths = {
  '/admin/logs': {
    get: {
      tags: ['Admin'],
      summary: 'Request log: who called what and when (newest first)',
      description: 'Needs the admin key in X-Admin-Key. API keys do not work here.',
      security: [{ AdminKey: [] }],
      parameters: [
        queryParam('limit', 'How many rows, 1 to 500', { type: 'integer', default: 100 }),
        queryParam('key', 'Only this key name', { type: 'string' }),
        queryParam('status', 'Only this HTTP status', { type: 'integer' }),
        queryParam('method', 'Only this method', { type: 'string', enum: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] }),
      ],
      responses: {
        '200': {
          description: 'Log rows',
          content: { 'application/json': { schema: array('RequestLog') } },
        },
        '400': { description: 'Invalid filter', content: { 'application/json': { schema: error } } },
        '401': { description: 'Missing or wrong admin key', content: { 'application/json': { schema: error } } },
        '404': { description: 'Admin access is not configured on this server', content: { 'application/json': { schema: error } } },
      },
    },
  },
};
