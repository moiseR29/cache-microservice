import { Request, Response, NextFunction } from 'express';
import { WinstonLogger } from '@infra/implements/WinstonLogger';
import { getTx } from '@infra/Utils';
import { Redis } from '@infra/libraries/Redis';
import { RedisCacheService } from '@infra/implements/RedisCacheService';
import { HTTP_STATUS } from '@core/Const';
import { GetCache } from '@app/cache';

interface GetCacheEndpointParams {
  key: string;
}

export const GetCacheEndpoint = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const logger = new WinstonLogger('GetCacheEndpoint', getTx(req));

  try {
    const params = req.params as unknown as GetCacheEndpointParams;
    const redisService = new RedisCacheService(logger, new Redis());
    const getCacheCase = new GetCache(logger, redisService);
    const caseResult = await getCacheCase.execute(params.key);
    return res.status(HTTP_STATUS.OK).send(caseResult.toRaw);
  } catch (error) {
    // @ts-ignore
    logger.error(error.message);
    next(error);
  }
};
