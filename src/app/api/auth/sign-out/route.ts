import { ACCESS_TOKEN_COOKIE } from '@auth/constants'
import { type NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/sign-in', request.url))

  response.cookies.delete(ACCESS_TOKEN_COOKIE)

  return response
}
