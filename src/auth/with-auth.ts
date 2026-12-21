import type { User } from '@core/domain/entities/user.entity'
import type { NextRequest, NextResponse } from 'next/server'
import { getAuthenticatedUser } from '.'

export function withAuth(
  handler: (
    request: NextRequest,
    user: User['profile'],
  ) => Promise<NextResponse>,
) {
  return async (request: NextRequest) => {
    const user = await getAuthenticatedUser()

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    return await handler(request, user)
  }
}
