import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS } from '@core/Const';
import { fifteenMinutes } from '@infra/implements/RedisCacheService';

const bodySchema = Joi.object({
  key: Joi.string().not().empty(),
  value: Joi.any().not().empty(),
  expiration: Joi.number().optional().default(fifteenMinutes),
});

export const validateSaveCacheBody = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = bodySchema.validate(req.body);
  if (result.error)
    return res
      .status(HTTP_STATUS.BAD_REQUEST)
      .json({ message: result.error.details[0].message });

  return next();
};
