import { CacheService, CacheDTO } from '@core/cache';
import { Logger } from '@core/tools';
import { Redis } from '@infra/libraries/Redis';

export const fifteenMinutes = 15;

export class RedisCacheService implements CacheService {
  private _logger: Logger;
  private _redis: Redis;
  private _expiration: number;

  constructor(
    logger: Logger,
    redis: Redis,
    expiration: number = fifteenMinutes,
  ) {
    this._logger = logger;
    this._redis = redis;
    this._expiration = expiration;
  }

  async save(key: string, value: string): Promise<void> {
    const client = await this.redis.getClient();
    await client.set(key, value);
    await client.expire(key, this.minutesToSeconds(this.expiration));
    await this.redis.closeClient();
  }

  async get(key: string): Promise<CacheDTO | undefined> {
    const client = await this.redis.getClient();
    const result = await client.get(key);
    const dto = CacheDTO.fromEntity({ key, value: result! });
    await this.redis.closeClient();
    return dto;
  }

  async exists(key: string): Promise<boolean> {
    const client = await this.redis.getClient();
    const result = await client.exists(key);
    await this.redis.closeClient();
    return !!result;
  }

  async delete(key: string): Promise<number> {
    let cursor = 0;
    let quantity = 0;
    this.logger.info(`To Delete: ${key}`);

    const client = await this.redis.getClient();
    const scans = await client.scan(cursor, { MATCH: key, COUNT: 1000 });

    for (const key of scans.keys) {
      quantity += 1;
      cursor = scans.cursor;
      await client.del(key);
    }

    return quantity;
  }

  private get redis(): Redis {
    return this._redis;
  }

  private get logger(): Logger {
    return this._logger;
  }

  private get expiration(): number {
    return this._expiration;
  }

  private minutesToSeconds(minutes: number): number {
    return minutes * 60;
  }
}
