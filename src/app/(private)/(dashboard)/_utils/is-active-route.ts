export function isActiveRoute(pathname: string, url: string) {
  if (url === '/') {
    return pathname === '/'
  }

  return pathname === url || pathname.startsWith(`${url}/`)
}
