import type { User } from '../entities/user.entity'

export interface IUsersRepository {
  findUserByEmail(email: User['email']): Promise<User | null>
  create(user: User): Promise<void>
}
