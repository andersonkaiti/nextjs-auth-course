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

export const POST = routeAdapter({
  schema: signInSchema,
  handler: async ({ email, password }) => {
    const usersRepository = new UsersRepository()
    const authGateway = new AuthGateway()
    const hashGateway = new HashGateway()
    const useCase = new SignInUseCase(usersRepository, authGateway, hashGateway)

    const response = await useCase.execute({
      email,
      password,
    })

    return NextResponse.json(response, { status: 200 })
  },
})
