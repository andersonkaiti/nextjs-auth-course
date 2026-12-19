import { HttpError } from '@core/application/errors/error'
import { type NextRequest, NextResponse } from 'next/server'
import { ZodError, type z } from 'zod'

interface IRouteAdapterParams<T extends z.ZodType> {
  schema: T
  handler: (data: z.infer<T>) => Promise<NextResponse>
}

export function routeAdapter<T extends z.ZodType>({
  schema,
  handler,
}: IRouteAdapterParams<T>) {
  return async (request: NextRequest) => {
    try {
      const body = await request.json()

      const data = schema.parse(body)

      return await handler(data)
    } catch (error: unknown) {
      if (error instanceof HttpError) {
        return NextResponse.json(
          { error: error.message },
          { status: error.statusCode },
        )
      }

      if (error instanceof ZodError) {
        return NextResponse.json(
          {
            error: error.issues.map((issue) => ({
              path: issue.path.join('.'),
            })),
          },
          { status: 400 },
        )
      }

      if (error instanceof SyntaxError) {
        return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
      }

      console.error(error)

      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 },
      )
    }
  }
}
