import { DeleteCacheCase, CacheKeyPattern } from '@core/cache/cases';
import { Errror } from '@core/Error';

export class DeleteCache extends DeleteCacheCase {
  async execute(key: CacheKeyPattern): Promise<string> {
    try {
      const result = await this.service.delete(key);

      let message = `no keys found, with the following pattern ${key}`;

      if (result != 0) {
        message = `${result} keys were deleted`;
      }

      return message;
    } catch (error) {
      // @ts-ignore
      this.logger.error(error.message);
      // @ts-ignore
      throw Errror.captureCatch(error, 'DeleteCacheError');
    }
  }
}
