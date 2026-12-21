import { getAuthenticatedUser } from '@auth/index'
import { AuthProvider } from '@providers/auth-provider'
import { redirect } from 'next/navigation'
import type { PropsWithChildren } from 'react'

export default async function DashboardLayout({ children }: PropsWithChildren) {
  const user = await getAuthenticatedUser()

  if (!user) {
    redirect('/sign-in')
  }

  return (
    <AuthProvider user={user}>
      <div className="grid min-h-svh w-full place-items-center p-6 md:p-10">
        <div className="w-full">{children}</div>
      </div>
    </AuthProvider>
  )
}
