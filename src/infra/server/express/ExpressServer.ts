/* eslint-disable @typescript-eslint/no-unused-vars */
import express, {
  Application,
  json,
  urlencoded,
  Router,
  Request,
  Response,
  NextFunction,
} from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { HTTP_STATUS } from '@core/Const';
import { ExpressRouter } from '@infra/server/express/ExpressRouter';
import { Errror } from '@core/Error';
import { authToken } from '@infra/server/express/middlewares/Auth';

export class ExpressServer {
  private app: Application;

  constructor() {
    this.app = express();
  }

  private config(): ExpressServer {
    this.app.use(json({ limit: '50mb' }));
    this.app.use(morgan('tiny'));
    this.app.use(cors());
    this.app.use(helmet());
    this.app.use(urlencoded({ extended: true }));
    return this;
  }

  private configRouter(router: Router): ExpressServer {
    this.app.use(authToken);
    this.app.use(router);
    this.app.use('*', (req: Request, res: Response) =>
      res.status(HTTP_STATUS.BAD_GATEWAY).send('Endpoint Not Found'),
    );
    this.app.use(
      (err: any, req: Request, res: Response, next: NextFunction) => {
        const parseError = Errror.checkError(err);
        return res
          .status(parseError.status)
          .send({ message: parseError.message, name: parseError.name });
      },
    );
    return this;
  }

  private get server(): Application {
    return this.app;
  }

  static create(): Application {
    const expressServer = new ExpressServer();
    return expressServer.config().configRouter(ExpressRouter.create()).server;
  }
}
