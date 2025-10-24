import { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS } from '@core/Const';

export const authToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.get('x-token');

  // eslint-disable-next-line security/detect-possible-timing-attacks
  if (token !== 'xx')
    return res
      .status(HTTP_STATUS.BAD_REQUEST)
      .json({ message: 'you don´t have permissions' });

  return next();
};
