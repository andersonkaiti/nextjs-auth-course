import { env } from '@config/env'
import type { IAuthGateway } from '@core/domain/gateways/auth.gateway'
import jwt from 'jsonwebtoken'

export class AuthGateway implements IAuthGateway {
  generate(sub: string): string {
    return jwt.sign(
      {
        sub,
      },
      env.JWT_SECRET,
      {
        expiresIn: '1d',
      },
    )
  }
}
