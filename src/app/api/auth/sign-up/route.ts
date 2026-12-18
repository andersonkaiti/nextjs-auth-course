import { db } from '@database/index'
import { usersTable } from '@database/schemas'
import { hash } from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { type NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const signUpSchema = z
  .object({
    name: z.string().trim().min(1),
    email: z.email(),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "The passwords don't match",
    path: ['confirmPassword'],
  })

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { success, error, data } = signUpSchema.safeParse(body)

    if (!success) {
      return Response.json(
        error.issues.map((issue) => ({
          path: issue.path.join('.'),
        })),
        { status: 400 },
      )
    }

    const { name, email, password } = data

    const [existingUser] = await db
      .select({
        id: usersTable.id,
      })
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1)

    if (existingUser) {
      return Response.json({ error: 'E-mail already in use' }, { status: 409 })
    }

    const hashedPassword = await hash(password, 8)

    await db
      .insert(usersTable)
      .values({
        name,
        email,
        password: hashedPassword,
      })
      .returning()

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error(error)

    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
