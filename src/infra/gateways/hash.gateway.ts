import type { IHashGateway } from '@core/domain/gateways/hash.gateway'
import { compare, hash } from 'bcryptjs'

export class HashGateway implements IHashGateway {
  private readonly cost = 12

  async hash(value: string) {
    return hash(value, this.cost)
  }

  async compare(value: string, hashedValue: string) {
    return compare(value, hashedValue)
  }
}
