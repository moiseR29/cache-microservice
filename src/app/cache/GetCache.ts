import { CacheDTO } from '@core/cache';
import { GetCacheCase, CacheKey } from '@core/cache/cases';
import { Errror } from '@core/Error';

export class GetCache extends GetCacheCase {
  async execute(key: CacheKey): Promise<CacheDTO> {
    try {
      const isExists = await this.service.exists(key);

      if (!isExists) {
        throw Errror.cacheDoesntExists(key);
      }

      const result = await this.service.get(key);
      return result!;
    } catch (error) {
      // @ts-ignore
      this.logger.error(error.message);
      // @ts-ignore
      throw Errror.captureCatch(error, 'GetCacheError');
    }
  }
}
