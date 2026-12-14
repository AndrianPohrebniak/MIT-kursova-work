import { Router } from 'express';
import { searchShowsHandler } from './search.js';

export const showsRouter = Router();

showsRouter.get('/search', searchShowsHandler);
