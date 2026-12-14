import { ERRORS } from '../constants/error.js';
import { EMAIL_PATTERN, PHONE_PATTERN, PROFILE_LIMITS } from '../constants/profile.js';
import type { Profile } from '../types/profile.js';

const FIELDS = Object.keys(PROFILE_LIMITS) as (keyof Profile)[];

// Takes only known fields. An empty string clears a field.
export function parseProfile(body: unknown): { changes: Partial<Profile> } | { error: string } {
  const source = (body ?? {}) as Record<string, unknown>;
  const changes: Partial<Profile> = {};

  for (const field of FIELDS) {
    const value = source[field];
    if (value === undefined) continue;
    if (typeof value !== 'string' || value.trim().length > PROFILE_LIMITS[field]) {
      return { error: `${field} must be a string, up to ${PROFILE_LIMITS[field]} characters` };
    }
    changes[field] = value.trim();
  }

  if (Object.keys(changes).length === 0) return { error: ERRORS.NOTHING_TO_UPDATE_PROFILE };
  if (changes.email && !EMAIL_PATTERN.test(changes.email)) return { error: ERRORS.INVALID_EMAIL };
  if (changes.phone && !PHONE_PATTERN.test(changes.phone)) return { error: ERRORS.INVALID_PHONE };

  return { changes };
}
