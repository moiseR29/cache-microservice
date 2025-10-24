import { CacheDTO } from './CacheDTO';

export interface CacheService {
  save(key: string, values: string): Promise<void>;
  get(key: string): Promise<CacheDTO | undefined>;
  delete(key: string): Promise<number>;
  exists(key: string): Promise<boolean>;
}
