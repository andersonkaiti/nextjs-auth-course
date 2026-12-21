import { routeAdapter } from '@adapters/route.adapter'
import { makeSignUpUseCase } from '@infra/factories/make-sign-up-use-case'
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
    const useCase = makeSignUpUseCase()

    await useCase.execute({
      name,
      email,
      password,
    })

    return new NextResponse(null, { status: 204 })
  },
})
