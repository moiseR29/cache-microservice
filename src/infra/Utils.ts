import { Request } from 'express';
import { v4 as uuidv4 } from 'uuid';

export const getTx = (req: Request<any>): string => {
  try {
    return req.get('x-tx') || uuidv4();
  } catch (error) {
    return uuidv4();
  }
};
