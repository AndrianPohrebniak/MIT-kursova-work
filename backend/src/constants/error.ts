export const ERRORS = {
  INVALID_API_KEY: 'invalid or missing API key',
  NOT_FOUND: 'not found',
  KEY_NAME_REQUIRED: 'Usage: npm run key:create -- <name>',
  INVALID_QUERY: 'q is required, up to 100 characters',
  TVMAZE_UNAVAILABLE: 'TVMaze is unavailable',
  INVALID_STATUS: 'status must be planned, watching, finished or dropped',
  INVALID_TVMAZE_ID: 'tvmazeId must be a positive integer',
  SHOW_NOT_FOUND: 'show not found in TVMaze',
  SHOW_ALREADY_ADDED: 'show is already in your list',
  INVALID_BODY: 'invalid request body',
  INTERNAL: 'internal error',
} as const;
