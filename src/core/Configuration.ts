import Config from 'config';

interface RedisConfig {
  url: string;
}

class ConfigManager {
  get env(): string {
    return Config.get('env');
  }

  get redis(): RedisConfig {
    return Config.get('redis');
  }
}

const i: ConfigManager = new ConfigManager();
export { i as ConfigManager };
