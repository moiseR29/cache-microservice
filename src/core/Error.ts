import { HTTP_STATUS } from './Const';

export abstract class Errror extends Error {
  private _status: number;

  constructor(
    message: string,
    name: string,
    status: number = HTTP_STATUS.BAD_GATEWAY,
  ) {
    super(message);
    this.name = name;
    this._status = status;
    Object.setPrototypeOf(this, Errror.prototype);
    Error.captureStackTrace(this, this.constructor);
  }

  get status() {
    return this._status;
  }

  static CoreError(message: string): CoreError {
    return new CoreError(message);
  }

  static InfraError(message: string): InfraError {
    return new InfraError(message);
  }

  static GenericError(message: string, name = 'GENERIC_ERROR'): GenericError {
    return new GenericError(message, name);
  }

  static checkError(error: any): Errror {
    return error instanceof Errror
      ? (error as Errror)
      : Errror.GenericError(error.message || 'GENERIC');
  }

  static cacheDoesntExists(key: string): CacheDoesntExists {
    return new CacheDoesntExists(`Key: ${key} doesnt exists`);
  }

  static captureCatch(error: Error, name: string): Errror {
    return error instanceof Errror
      ? (error as Errror)
      : Errror.GenericError(error.message, name);
  }
}

class CoreError extends Errror {
  constructor(message: string) {
    super(message, 'CORE_ERROR');
  }
}

class InfraError extends Errror {
  constructor(message: string) {
    super(message, 'INFRA_ERROR', HTTP_STATUS.INTERNAL_ERROR);
  }
}

class GenericError extends Errror {
  constructor(message: string, name = 'GENERIC_ERROR') {
    super(message, name, HTTP_STATUS.FORBIDDEN);
  }
}

class CacheDoesntExists extends Errror {
  constructor(message: string) {
    super(message, 'CacheDoesntExists', HTTP_STATUS.NOT_FOUND);
  }
}
