import { routeAdapter } from '@adapters/route.adapter'
import { SignInUseCase } from '@core/application/use-cases/sign-in.usecase'
import { UsersRepository } from '@infra/database/repositories/users.repository'
import { AuthGateway } from '@infra/gateways/auth.gateway'
import { HashGateway } from '@infra/gateways/hash.gateway'
import { NextResponse } from 'next/server'
import { z } from 'zod'

export const signInSchema = z.object({
  email: z.email().toLowerCase(),
  password: z.string().min(8).max(72),
})

const ONE_MINUTE = 60
const ONE_HOUR = 60 * ONE_MINUTE
const ONE_DAY = 24 * ONE_HOUR
const SEVEN_DAYS = 7 * ONE_DAY

export const POST = routeAdapter({
  schema: signInSchema,
  handler: async ({ email, password }) => {
    const usersRepository = new UsersRepository()
    const authGateway = new AuthGateway()
    const hashGateway = new HashGateway()
    const useCase = new SignInUseCase(usersRepository, authGateway, hashGateway)

    const { accessToken } = await useCase.execute({
      email,
      password,
    })

    const response = new NextResponse(null, { status: 204 })

    response.cookies.set('accessToken', accessToken, {
      httpOnly: true,
      maxAge: SEVEN_DAYS,
      path: '/',
      sameSite: 'strict',
      secure: true,
    })

    return response
  },
})
