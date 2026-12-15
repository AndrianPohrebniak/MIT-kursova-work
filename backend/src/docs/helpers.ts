// Small helpers, so every operation in the spec stays short.
const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
const json = (schema: object) => ({ 'application/json': { schema } });

export const schema = ref;
export const array = (name: string) => ({ type: 'array', items: ref(name) });

export const pathParam = (name: string, description: string) => ({
  name,
  in: 'path',
  required: true,
  description,
  schema: { type: 'integer', minimum: 1 },
});

export const queryParam = (name: string, description: string, schema: object, required = false) => ({
  name,
  in: 'query',
  required,
  description,
  schema,
});

export const body = (properties: object, required: string[] = []) => ({
  required: true,
  content: json({ type: 'object', properties, ...(required.length && { required }) }),
});

const ERROR_DESCRIPTIONS: Record<string, string> = {
  '400': 'Invalid input',
  '401': 'Missing or wrong API key',
  '404': 'Not found',
  '409': 'Already exists',
  '429': 'Too many requests',
  '502': 'TVMaze is unavailable',
};

export function operation(
  summary: string,
  options: {
    tag: string;
    params?: object[];
    requestBody?: object;
    ok?: { status: string; description: string; schema?: object };
    errors?: string[];
  },
) {
  const ok = options.ok ?? { status: '200', description: 'OK' };
  return {
    tags: [options.tag],
    summary,
    ...(options.params && { parameters: options.params }),
    ...(options.requestBody && { requestBody: options.requestBody }),
    responses: {
      [ok.status]: { description: ok.description, ...(ok.schema && { content: json(ok.schema) }) },
      // Every protected endpoint can answer 401 and 429.
      ...Object.fromEntries(
        [...(options.errors ?? []), '401', '429'].map((code) => [
          code,
          { description: ERROR_DESCRIPTIONS[code], content: json(ref('Error')) },
        ]),
      ),
    },
  };
}
