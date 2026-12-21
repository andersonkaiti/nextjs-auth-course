import { getAuthenticatedUser } from '@auth/index'
import { AuthProvider } from '@providers/auth-provider'
import { redirect } from 'next/navigation'
import type { PropsWithChildren } from 'react'

export default async function PrivateLayout({ children }: PropsWithChildren) {
  const user = await getAuthenticatedUser()

  if (!user) {
    redirect('/sign-in')
  }

  return <AuthProvider user={user}>{children}</AuthProvider>
}
