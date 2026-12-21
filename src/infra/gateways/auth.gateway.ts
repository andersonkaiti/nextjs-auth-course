import { env } from '@config/env'
import type { IAuthGateway } from '@core/domain/gateways/auth.gateway'
import jwt from 'jsonwebtoken'
import { z } from 'zod'

const payloadSchema = z.object({
  sub: z.uuidv7(),
})

export class AuthGateway implements IAuthGateway {
  generate(sub: string): string {
    return jwt.sign({ sub }, env.JWT_SECRET, { expiresIn: '1d' })
  }

  verify(token: string): string | null {
    try {
      const { sub } = payloadSchema.parse(jwt.verify(token, env.JWT_SECRET))

      return sub
    } catch {
      return null
    }
  }
}
