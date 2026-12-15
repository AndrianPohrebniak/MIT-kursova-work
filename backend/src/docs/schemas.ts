const integer = { type: 'integer' };
const string = { type: 'string' };
const nullable = (type: string) => ({ type: [type, 'null'] });
const status = { type: 'string', enum: ['planned', 'watching', 'finished', 'dropped'] };

export const schemas = {
  Error: { type: 'object', properties: { error: string } },
  Profile: {
    type: 'object',
    properties: { name: string, email: string, phone: string, city: string, about: string },
  },
  Stats: {
    type: 'object',
    properties: {
      shows: integer,
      byStatus: {
        type: 'object',
        properties: { planned: integer, watching: integer, finished: integer, dropped: integer },
      },
      averageRating: nullable('number'),
      notes: integer,
      tags: integer,
    },
  },
  Show: {
    type: 'object',
    properties: {
      tvmazeId: integer,
      title: string,
      premiered: nullable('string'),
      status: string,
      genres: { type: 'array', items: string },
      image: nullable('string'),
    },
  },
  CastMember: {
    type: 'object',
    properties: { id: integer, name: string, character: string, image: nullable('string') },
  },
  ShowDetails: {
    allOf: [
      { $ref: '#/components/schemas/Show' },
      {
        type: 'object',
        properties: {
          summary: string,
          language: nullable('string'),
          runtime: nullable('integer'),
          ended: nullable('string'),
          officialSite: nullable('string'),
          channel: nullable('string'),
          tvmazeRating: nullable('number'),
          imdbId: nullable('string'),
          imdbRating: { ...nullable('number'), description: 'Null when OMDB_API_KEY is not set' },
          cast: { type: 'array', items: { $ref: '#/components/schemas/CastMember' } },
        },
      },
    ],
  },
  Tag: { type: 'object', properties: { id: integer, name: string } },
  TagWithCount: {
    type: 'object',
    properties: { id: integer, name: string, showCount: integer },
  },
  MyShow: {
    type: 'object',
    properties: {
      id: integer,
      tvmazeId: integer,
      title: string,
      status,
      rating: { ...nullable('integer'), minimum: 1, maximum: 10 },
      image: nullable('string'),
      tags: { type: 'array', items: { $ref: '#/components/schemas/Tag' } },
      createdAt: string,
    },
  },
  Note: { type: 'object', properties: { id: integer, text: string, createdAt: string } },
  Comment: {
    type: 'object',
    properties: { id: integer, author: string, text: string, createdAt: string, isMine: { type: 'boolean' } },
  },
  RequestLog: {
    type: 'object',
    properties: {
      id: integer,
      createdAt: string,
      apiKeyId: nullable('integer'),
      keyName: nullable('string'),
      method: string,
      path: string,
      status: integer,
      durationMs: integer,
    },
  },
  Version: { type: 'object', properties: { version: string, commit: string } },
};
