import { Logger } from '@core/tools';
import { CacheService } from '../CacheService';
import { CacheDTO, CacheRaw } from '../CacheDTO';

export abstract class SaveCacheCase {
  constructor(private _logger: Logger, private _service: CacheService) {}

  protected get logger(): Logger {
    return this._logger;
  }

  protected get service(): CacheService {
    return this._service;
  }

  abstract execute(payload: CacheRaw): Promise<CacheDTO>;
}
