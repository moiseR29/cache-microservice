import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS } from '@core/Const';

const bodySchema = Joi.object({
  key: Joi.string().not().empty(),
});

export const validateGetCacheParam = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = bodySchema.validate(req.params);
  if (result.error)
    return res
      .status(HTTP_STATUS.BAD_REQUEST)
      .json({ message: result.error.details[0].message });

  return next();
};
