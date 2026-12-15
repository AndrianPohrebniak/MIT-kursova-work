import { ERRORS } from '../constants/error.js';
import { AppError } from '../utils/AppError.js';

// Any TVMaze failure becomes 502: it is not the client's fault.
export async function callTvmaze<T>(request: () => Promise<T>): Promise<T> {
  try {
    return await request();
  } catch (error) {
    console.error(error);
    throw new AppError(502, ERRORS.TVMAZE_UNAVAILABLE);
  }
}
