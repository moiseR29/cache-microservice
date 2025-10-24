import { Router } from 'express';
import { CacheRouter } from './routers';

export class ExpressRouter {
  static create(): Router {
    const route = Router();
    route.use(CacheRouter);
    return route;
  }
}
