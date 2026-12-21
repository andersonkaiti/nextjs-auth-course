'use client'

import { usePathname } from 'next/navigation'
import { mainNavigation } from '../_constants/main-navigation'
import { isActiveRoute } from '../_utils/is-active-route'

export function CurrentPageTitle() {
  const pathname = usePathname()
  const currentPage = mainNavigation.find((item) =>
    isActiveRoute(pathname, item.url),
  )

  return (
    <h1 className="text-base font-medium">
      {currentPage?.title ?? 'Dashboard'}
    </h1>
  )
}
