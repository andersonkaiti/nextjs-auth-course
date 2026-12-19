import { routeAdapter } from '@adapters/route.adapter'
import { SignUpUseCase } from '@core/application/use-cases/sign-up.usecase'
import { UsersRepository } from '@infra/database/repositories/users.repository'
import { HashGateway } from '@infra/gateways/hash.gateway'
import { NextResponse } from 'next/server'
import { z } from 'zod'

export const signUpSchema = z
  .object({
    name: z.string().trim().min(1),
    email: z.email().toLowerCase(),
    password: z.string().min(8).max(72),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "The passwords don't match",
    path: ['confirmPassword'],
  })

export const POST = routeAdapter({
  schema: signUpSchema,
  handler: async ({ name, email, password }) => {
    const usersRepository = new UsersRepository()
    const hashGateway = new HashGateway()
    const useCase = new SignUpUseCase(usersRepository, hashGateway)

    await useCase.execute({
      name,
      email,
      password,
    })

    return new NextResponse(null, { status: 204 })
  },
})
