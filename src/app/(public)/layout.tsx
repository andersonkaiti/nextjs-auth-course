import { getAuthenticatedUser } from '@auth/index'
import { redirect } from 'next/navigation'
import type { PropsWithChildren } from 'react'

export default async function PublicLayout({ children }: PropsWithChildren) {
  const user = await getAuthenticatedUser()

  if (user) {
    redirect('/')
  }

  return children
}
