import { withAuth } from '@auth/with-auth'
import type { User } from '@core/domain/entities/user.entity'
import { type NextRequest, NextResponse } from 'next/server'

export const GET = withAuth(
  async (_request: NextRequest, _user: User['profile']) => {
    return NextResponse.json({
      orders: Array.from({ length: 10 }, (_, index: number) => index).map(
        (index: number) => index + 1,
      ),
    })
  },
)
