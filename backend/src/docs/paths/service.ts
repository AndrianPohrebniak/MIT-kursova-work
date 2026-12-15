import { schema } from '../helpers.js';

// Public endpoints: no security.
const publicOperation = (summary: string, description: string, responseSchema: object) => ({
  tags: ['Service'],
  summary,
  security: [],
  responses: { '200': { description, content: { 'application/json': { schema: responseSchema } } } },
});

export const servicePaths = {
  '/health': {
    get: publicOperation('Health check', 'Server is running', {
      type: 'object',
      properties: { status: { type: 'string' } },
    }),
  },
  '/about': {
    get: publicOperation('Who made this: author, group, university and project info', 'About the author and the project', {
      type: 'object',
      properties: {
        author: {
          type: 'object',
          properties: {
            fullName: { type: 'string' },
            group: { type: 'string' },
            specialty: { type: 'string' },
            university: { type: 'string' },
            city: { type: 'string' },
            year: { type: 'integer' },
          },
        },
        project: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            description: { type: 'string' },
            course: { type: 'string' },
            stack: { type: 'array', items: { type: 'string' } },
            externalApis: { type: 'array', items: { type: 'string' } },
            repository: { type: 'string' },
            version: { type: 'string' },
            commit: { type: 'string' },
          },
        },
      },
    }),
  },
  '/version': {
    get: publicOperation('App version and git commit', 'Version from package.json, commit from git', schema('Version')),
  },
};
