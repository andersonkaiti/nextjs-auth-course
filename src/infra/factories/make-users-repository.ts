import type { IUsersRepository } from '@core/domain/repositories/user.repository'
import { UsersRepository } from '@infra/database/repositories/users.repository'

export function makeUsersRepository(): IUsersRepository {
  return new UsersRepository()
}
