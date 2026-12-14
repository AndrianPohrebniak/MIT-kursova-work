import { MAX_TAG_LENGTH } from '../constants/limits.js';

// Returns undefined for a missing, empty or too long name.
export function parseTagName(value: unknown): string | undefined {
  const name = typeof value === 'string' ? value.trim() : '';
  return name && name.length <= MAX_TAG_LENGTH ? name : undefined;
}
