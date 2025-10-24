import { IDontKnow } from '../Types';

export interface Logger {
  info(message: IDontKnow, ...data: Array<IDontKnow>): void;
  error(message: IDontKnow, ...data: Array<IDontKnow>): void;
  warn(message: IDontKnow, ...data: Array<IDontKnow>): void;
  track(message: IDontKnow, ...data: Array<IDontKnow>): void;
  debug(message: IDontKnow, ...data: Array<IDontKnow>): void;
  tx(): string;
}
