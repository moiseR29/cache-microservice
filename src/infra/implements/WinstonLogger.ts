import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { Logger } from '@core/tools';
import {
  WinstonLoggerClient,
  WinstonLoggerCreator,
} from '@infra/libraries/Winston';
import { ConfigManager } from '@core/Configuration';

export class WinstonLogger implements Logger {
  private log: WinstonLoggerClient;
  private _idTx: string;
  private _start: moment.Moment;
  private _name: string;
  private _service: string;

  constructor(name: string, tx: string = uuidv4()) {
    const env = ConfigManager.env;
    this._name = name;
    this.log = WinstonLoggerCreator.create(name, tx);
    this._idTx = tx;
    this._start = moment().utc();
    this._service = `cache-${env}`;
  }

  track(message: any, ...data: any[]): void {
    this.log.info(this.generateMessage(message, data));
  }

  debug(message: any, ...data: any[]): void {
    this.log.debug(this.generateMessage(message, data));
  }

  info(message: any, ...data: any[]): void {
    this.log.info(this.generateMessage(message, data));
  }

  error(message: any, ...data: any[]): void {
    this.log.error(this.generateMessage(message, data));
  }

  warn(message: any, ...data: any[]): void {
    this.log.warn(this.generateMessage(message, data));
  }

  tx(): string {
    return this.uuid;
  }

  private generateMessage(message: any, metadata: any): any {
    return {
      flowName: this.name,
      uuid: this.uuid,
      message: this.convertObject(message),
      metadata,
      time: this.calculate(),
      memory: this.memory(),
      service: this.service,
    };
  }

  private convertObject(message: any): any {
    return typeof message === 'object' ? JSON.stringify(message) : message;
  }

  private calculate(): string {
    return `${moment
      .duration(moment().utc().diff(this._start))
      .milliseconds()
      .toFixed(3)} ms`;
  }

  private memory(): string {
    return `${
      (Math.round(process.memoryUsage().heapUsed / 1024 / 1024) * 100) / 100
    } MB`;
  }

  private get name(): string {
    return this._name;
  }

  private get uuid(): string {
    return this._idTx;
  }

  private get service(): string {
    return this._service;
  }
}
