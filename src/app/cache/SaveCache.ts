import { CacheDTO, CacheRaw } from '@core/cache';
import { SaveCacheCase } from '@core/cache/cases';
import { Errror } from '@core/Error';

export class SaveCache extends SaveCacheCase {
  async execute(payload: CacheRaw): Promise<CacheDTO> {
    try {
      const dto = CacheDTO.fromRaw(payload);
      await this.service.save(dto.key, dto.value);
      return dto;
    } catch (error) {
      // @ts-ignore
      this.logger.error(error.message);
      // @ts-ignore
      throw Errror.captureCatch(error, 'SaveCacheError');
    }
  }
}
