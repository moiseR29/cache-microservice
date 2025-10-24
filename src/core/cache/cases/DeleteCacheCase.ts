import { Logger } from '@core/tools';
import { CacheService } from '@core/cache';

export type CacheKeyPattern = string;

export abstract class DeleteCacheCase {
  constructor(private _logger: Logger, private _service: CacheService) {}

  get logger(): Logger {
    return this._logger;
  }

  get service(): CacheService {
    return this._service;
  }

  abstract execute(key: CacheKeyPattern): Promise<string>;
}
