import { MAX_NOTE_LENGTH } from '../constants/limits.js';

// Returns undefined for a missing, empty or too long text.
export function parseNoteText(value: unknown): string | undefined {
  const text = typeof value === 'string' ? value.trim() : '';
  return text && text.length <= MAX_NOTE_LENGTH ? text : undefined;
}
