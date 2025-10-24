import { Request, Response, NextFunction } from 'express';
import { WinstonLogger } from '@infra/implements/WinstonLogger';
import { getTx } from '@infra/Utils';
import { Redis } from '@infra/libraries/Redis';
import { RedisCacheService } from '@infra/implements/RedisCacheService';
import { HTTP_STATUS } from '@core/Const';
import { DeleteCache } from '@app/cache';

interface DeleteCacheEndpointParams {
  key: string;
}

export const DeleteCacheEndpoint = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const logger = new WinstonLogger('DeleteCacheEndpoint', getTx(req));

  try {
    const params = req.body as unknown as DeleteCacheEndpointParams;
    const redisService = new RedisCacheService(logger, new Redis());
    const getCacheCase = new DeleteCache(logger, redisService);
    const caseResult = await getCacheCase.execute(params.key);
    return res.status(HTTP_STATUS.OK).send({ message: caseResult });
  } catch (error) {
    // @ts-ignore
    logger.error(error.message);
    next(error);
  }
};
