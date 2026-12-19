import { User } from '@core/domain/entities/user.entity'
import type { IHashGateway } from '@core/domain/gateways/hash.gateway'
import type { IUsersRepository } from '@core/domain/repositories/user.repository'
import { ConflictError } from '../errors/conflict-error'

export class SignUpUseCase {
  constructor(
    private readonly usersRepository: IUsersRepository,
    private readonly hashGateway: IHashGateway,
  ) {}

  async execute({
    name,
    email,
    password,
  }: SignUpUseCase.InputDTO): Promise<SignUpUseCase.OutputDTO> {
    const existingUser = await this.usersRepository.findUserByEmail(email)

    if (existingUser) {
      throw new ConflictError('E-mail already in use')
    }

    const hashedPassword = await this.hashGateway.hash(password)

    const user = new User({
      name,
      password: hashedPassword,
      email,
    })

    await this.usersRepository.create(user)
  }
}

export namespace SignUpUseCase {
  export type InputDTO = {
    name: string
    email: string
    password: string
  }

  export type OutputDTO = void
}
