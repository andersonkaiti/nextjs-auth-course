import type { IAuthGateway } from '@core/domain/gateways/auth.gateway'
import { AuthGateway } from '@infra/gateways/auth.gateway'

export function makeAuthGateway(): IAuthGateway {
  return new AuthGateway()
}
