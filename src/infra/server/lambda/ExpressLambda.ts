import 'module-alias/register';
import serverless from 'serverless-http';
import { ExpressServer } from '@infra/server/express/ExpressServer';

export const handlerExpressLambda = serverless(ExpressServer.create());
