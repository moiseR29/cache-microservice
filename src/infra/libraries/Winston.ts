import {
  createLogger,
  format,
  Logger as WinstonLoggerClient,
  transport as WinstonTransport,
  transports,
} from 'winston';

const { combine, timestamp, printf } = format;

const prettyFormat = printf(({ level, message, timestamp, ...rest }: any) => {
  const { flowName, uuid, time = '...', memory } = rest;
  return `${timestamp} | ${level} | ${flowName} | ${uuid} | ${time} : ${memory} | ${message}`;
});

export { WinstonLoggerClient };

export class WinstonLoggerCreator {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  static create(flowName: string, tx: string): WinstonLoggerClient {
    const transs: Array<WinstonTransport> = [
      new transports.Console({
        format: combine(
          timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
          format.json(),
          prettyFormat,
        ),
      }),
    ];

    return createLogger({
      transports: transs,
      level: 'info',
      format: combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.json(),
      ),
    });
  }
}
