import { getAuthenticatedUser } from '@auth/index'
import { SidebarInset, SidebarProvider } from '@components/ui/sidebar'
import { AuthProvider } from '@providers/auth-provider'
import { redirect } from 'next/navigation'
import type { CSSProperties, PropsWithChildren } from 'react'
import { AppSidebar } from './_components/app-sidebar'
import { SiteHeader } from './_components/site-header'

export default async function DashboardLayout({ children }: PropsWithChildren) {
  const user = await getAuthenticatedUser()

  if (!user) {
    redirect('/sign-in')
  }

  return (
    <AuthProvider user={user}>
      <div className="grid min-h-svh w-full place-items-center p-6 md:p-10">
        <div className="w-full">
          <SidebarProvider
            style={
              {
                '--sidebar-width': 'calc(var(--spacing) * 72)',
                '--header-height': 'calc(var(--spacing) * 12)',
              } as CSSProperties
            }
          >
            <AppSidebar variant="inset" />
            <SidebarInset>
              <SiteHeader />
              <div className="flex flex-1 flex-col">{children}</div>
            </SidebarInset>
          </SidebarProvider>
        </div>
      </div>
    </AuthProvider>
  )
}
