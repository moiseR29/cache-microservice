import { IDontKnow, IDontKnowAdditionals } from '@core/Types';

interface CachePartial {
  key: string;
}

export interface CacheRaw extends CachePartial {
  value: IDontKnowAdditionals | IDontKnow;
}

export interface CacheEntity extends CachePartial {
  value: string;
}

export class CacheDTO {
  private entity: CacheEntity;

  private constructor(raw: CacheRaw | CacheEntity) {
    this.entity = this.validateAndFormatValue(raw);
  }

  get key(): string {
    return this.entity.key;
  }

  get value(): string {
    return this.entity.value;
  }

  get toRaw(): CacheRaw {
    return {
      ...this.entity,
      value: JSON.parse(this.entity.value),
    };
  }

  get toEntity(): CacheEntity {
    return this.entity;
  }

  private validateAndFormatValue(raw: CacheRaw): CacheEntity {
    return {
      key: raw.key,
      value:
        typeof raw.value === 'string' ? raw.value : JSON.stringify(raw.value),
    };
  }

  static fromRaw(raw: CacheRaw): CacheDTO {
    return new CacheDTO(raw);
  }

  static fromEntity(entity: CacheEntity): CacheDTO {
    return new CacheDTO(entity);
  }
}
