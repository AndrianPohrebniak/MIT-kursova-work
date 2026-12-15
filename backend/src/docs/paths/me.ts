import { body, operation, schema } from '../helpers.js';

const profile = { type: 'string' };

export const mePaths = {
  '/me': {
    get: operation('Profile of the key owner', {
      tag: 'Profile',
      ok: { status: '200', description: 'Profile', schema: schema('Profile') },
    }),
    patch: operation('Update the profile (send at least one field)', {
      tag: 'Profile',
      requestBody: body({ name: profile, email: profile, phone: profile, city: profile, about: profile }),
      ok: { status: '200', description: 'Updated profile', schema: schema('Profile') },
      errors: ['400'],
    }),
  },
  '/stats': {
    get: operation('Statistics of my list', {
      tag: 'Profile',
      ok: { status: '200', description: 'Counts and average rating', schema: schema('Stats') },
    }),
  },
};
