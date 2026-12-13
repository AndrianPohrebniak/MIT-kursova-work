import { createHash } from 'node:crypto';

export const hashKey = (key: string) => createHash('sha256').update(key).digest('hex');
