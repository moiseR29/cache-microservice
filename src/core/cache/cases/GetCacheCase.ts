import { Logger } from '@core/tools';
import { CacheDTO, CacheService } from '@core/cache';

export type CacheKey = string;

export abstract class GetCacheCase {
  constructor(private _logger: Logger, private _service: CacheService) {}

  get logger(): Logger {
    return this._logger;
  }

  get service(): CacheService {
    return this._service;
  }

  abstract execute(key: CacheKey): Promise<CacheDTO>;
}
