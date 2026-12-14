import { SHOW_STATUSES } from '../constants/status.js';
import type { ShowStatus } from '../types/myShow.js';

export const isShowStatus = (value: unknown): value is ShowStatus =>
  SHOW_STATUSES.includes(value as ShowStatus);
