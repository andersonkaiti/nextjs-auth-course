import { makeAuthGateway } from '@infra/factories/make-auth-gateway'
import { makeUsersRepository } from '@infra/factories/make-users-repository'
import { io } from 'next/cache'
import { cookies } from 'next/headers'
import { ACCESS_TOKEN_COOKIE } from './constants'

export async function getAuthenticatedUser() {
  const cookieStore = await cookies()
  const token = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value ?? ''

  await io()

  const userId = makeAuthGateway().verify(token)

  if (!userId) {
    return null
  }

  const user = await makeUsersRepository().findUserById(userId)

  return user?.profile ?? null
}
