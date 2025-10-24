import 'module-alias/register';
import { handlerExpressLambda } from '@infra/server/lambda/ExpressLambda';

export const handler = handlerExpressLambda;
