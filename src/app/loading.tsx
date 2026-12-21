import { Card, CardContent, CardFooter, CardHeader } from '@components/ui/card'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
} from '@components/ui/sidebar'
import { Skeleton } from '@components/ui/skeleton'
import type { CSSProperties } from 'react'

const NAV_MAIN = [
  { id: 'dashboard', width: 'w-20' },
  { id: 'lifecycle', width: 'w-16' },
  { id: 'analytics', width: 'w-18' },
  { id: 'projects', width: 'w-16' },
  { id: 'team', width: 'w-12' },
]
const NAV_DOCUMENTS = [
  { id: 'data-library', width: 'w-20' },
  { id: 'reports', width: 'w-16' },
  { id: 'word-assistant', width: 'w-28' },
]
const NAV_SECONDARY = [
  { id: 'settings', width: 'w-16' },
  { id: 'get-help', width: 'w-16' },
  { id: 'search', width: 'w-14' },
]
const CARDS = ['revenue', 'customers', 'accounts', 'growth']
const CHART_RANGES = ['3-months', '30-days', '7-days']
const TABLE_TABS = ['outline', 'past-performance', 'key-personnel', 'focus']
const TABLE_ROWS = ['row-1', 'row-2', 'row-3', 'row-4', 'row-5', 'row-6']

export default function Loading() {
  return (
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
          <Sidebar collapsible="offcanvas" variant="inset">
            <SidebarHeader>
              <div className="flex h-8 items-center gap-2 p-1.5">
                <Skeleton className="size-5" />
                <Skeleton className="h-4 w-24" />
              </div>
            </SidebarHeader>

            <SidebarContent>
              <SidebarGroup className="gap-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-8 flex-1" />
                  <Skeleton className="size-8" />
                </div>
                <SidebarMenu>
                  {NAV_MAIN.map(({ id, width }) => (
                    <SidebarMenuItem
                      key={id}
                      className="flex h-8 items-center gap-2 px-2"
                    >
                      <Skeleton className="size-4" />
                      <Skeleton className={`h-4 ${width}`} />
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>

              <SidebarGroup>
                <div className="flex h-8 items-center px-2">
                  <Skeleton className="h-3 w-16" />
                </div>
                <SidebarMenu>
                  {NAV_DOCUMENTS.map(({ id, width }) => (
                    <SidebarMenuItem
                      key={id}
                      className="flex h-8 items-center gap-2 px-2"
                    >
                      <Skeleton className="size-4" />
                      <Skeleton className={`h-4 ${width}`} />
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>

              <SidebarGroup className="mt-auto">
                <SidebarMenu>
                  {NAV_SECONDARY.map(({ id, width }) => (
                    <SidebarMenuItem
                      key={id}
                      className="flex h-8 items-center gap-2 px-2"
                    >
                      <Skeleton className="size-4" />
                      <Skeleton className={`h-4 ${width}`} />
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
              <div className="flex items-center gap-2 p-2">
                <Skeleton className="size-8 rounded-lg" />
                <div className="flex flex-1 flex-col gap-1.5">
                  <Skeleton className="h-3.5 w-20" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </div>
            </SidebarFooter>
          </Sidebar>

          <SidebarInset>
            <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b px-4 lg:px-6">
              <Skeleton className="size-7" />
              <Skeleton className="h-4 w-24" />
            </header>

            <div className="@container/main flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
                {CARDS.map((card) => (
                  <Card key={card}>
                    <CardHeader className="gap-3">
                      <div className="flex items-center justify-between">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-5 w-16 rounded-full" />
                      </div>
                      <Skeleton className="h-8 w-32" />
                    </CardHeader>
                    <CardFooter className="flex-col items-start gap-2.5">
                      <Skeleton className="h-4 w-40" />
                      <Skeleton className="h-4 w-48" />
                    </CardFooter>
                  </Card>
                ))}
              </div>

              <div className="px-4 lg:px-6">
                <Card>
                  <CardHeader className="flex items-start justify-between">
                    <div className="flex flex-col gap-2">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-4 w-48" />
                    </div>
                    <div className="hidden gap-2 lg:flex">
                      {CHART_RANGES.map((range) => (
                        <Skeleton key={range} className="h-9 w-28" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-62.5 w-full" />
                  </CardContent>
                </Card>
              </div>

              <div className="flex flex-col gap-4 px-4 lg:px-6">
                <div className="flex items-center justify-between">
                  <div className="bg-muted/50 hidden gap-1 rounded-lg p-1 lg:flex">
                    {TABLE_TABS.map((tab) => (
                      <Skeleton key={tab} className="h-7 w-28" />
                    ))}
                  </div>
                  <Skeleton className="h-9 w-40 lg:hidden" />
                  <div className="flex gap-2">
                    <Skeleton className="h-9 w-28" />
                    <Skeleton className="h-9 w-32" />
                  </div>
                </div>
                <div className="overflow-hidden rounded-lg border">
                  <Skeleton className="h-10 rounded-none" />
                  {TABLE_ROWS.map((row) => (
                    <div
                      key={row}
                      className="flex h-12 items-center gap-4 border-t px-4"
                    >
                      <Skeleton className="size-4" />
                      <Skeleton className="h-4 flex-1" />
                      <Skeleton className="hidden h-5 w-24 rounded-full md:block" />
                      <Skeleton className="hidden h-5 w-20 rounded-full md:block" />
                      <Skeleton className="h-4 w-8" />
                      <Skeleton className="h-4 w-8" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  )
}
