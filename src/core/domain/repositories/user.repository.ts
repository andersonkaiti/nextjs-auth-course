import type { User } from '../entities/user.entity'

export interface IUsersRepository {
  findUserById(id: User['id']): Promise<User | null>
  findUserByEmail(email: User['email']): Promise<User | null>
  create(user: User): Promise<void>
}
