import { Request, Response, NextFunction } from 'express';
import { WinstonLogger } from '@infra/implements/WinstonLogger';
import { getTx } from '@infra/Utils';
import { Redis } from '@infra/libraries/Redis';
import { RedisCacheService } from '@infra/implements/RedisCacheService';
import { HTTP_STATUS } from '@core/Const';
import { SaveCache } from '@app/cache';
import { CacheRaw } from '@core/cache';

export interface SaveCacheEndpointBody extends CacheRaw {
  expiration: number;
}

export const SaveCacheEndpoint = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<any> => {
  const logger = new WinstonLogger('SaveCacheEndpoint', getTx(req));

  try {
    const body = req.body as SaveCacheEndpointBody;
    const redisService = new RedisCacheService(
      logger,
      new Redis(),
      body.expiration,
    );
    const resultCase = await new SaveCache(logger, redisService).execute(body);
    return res
      .status(HTTP_STATUS.OK)
      .send({ message: 'Saved', key: resultCase.key });
  } catch (error) {
    // @ts-ignore
    logger.error(error.message);
    next(error);
  }
};
