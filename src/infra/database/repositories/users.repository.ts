import type { User } from '@core/domain/entities/user.entity'
import type { IUsersRepository } from '@core/domain/repositories/user.repository'
import { eq } from 'drizzle-orm'
import { db } from '..'
import { usersTable } from '../schemas'

export class UsersRepository implements IUsersRepository {
  private readonly database = db

  async findUserByEmail(email: string) {
    const [existingUser] = await this.database
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1)

    return existingUser ?? null
  }

  async create({ id, name, email, password }: User): Promise<void> {
    await this.database.insert(usersTable).values({
      id,
      name,
      email,
      password,
    })
  }
}
