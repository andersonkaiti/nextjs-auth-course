import type { IHashGateway } from '@core/domain/gateways/hash.gateway'
import { HashGateway } from '@infra/gateways/hash.gateway'

export function makeHashGateway(): IHashGateway {
  return new HashGateway()
}
