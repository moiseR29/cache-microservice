import { createClient, RedisClientType } from 'redis';
import { Errror } from '@core/Error';
import { ConfigManager } from '@core/Configuration';

class RedisError extends Errror {
  constructor(message: string) {
    super(`Error on client creation: ${message}`, 'REDIS_ERROR');
  }
}

export type RedisClient = RedisClientType;

export class Redis {
  private _client: RedisClientType;

  constructor() {
    const url = ConfigManager.redis.url;
    this._client = createClient({
      url,
    });
    this.client.on('error', (err) => {
      // @ts-ignore
      throw new RedisError(err.message);
    });
  }

  private get client(): RedisClientType {
    return this._client;
  }

  async getClient(): Promise<RedisClientType> {
    try {
      await this.client.connect();
    } catch (error) {
      // @ts-ignore
      throw new RedisError(error.message);
    }
    return this.client;
  }

  async closeClient(): Promise<void> {
    await this.client.disconnect();
  }
}
