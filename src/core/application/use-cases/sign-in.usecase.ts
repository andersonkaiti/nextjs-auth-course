import type { IAuthGateway } from '@core/domain/gateways/auth.gateway'
import type { IHashGateway } from '@core/domain/gateways/hash.gateway'
import type { IUsersRepository } from '@core/domain/repositories/user.repository'
import { UnauthorizedError } from '../errors/unauthorized-error'

export class SignInUseCase {
  constructor(
    private readonly usersRepository: IUsersRepository,
    private readonly authGateway: IAuthGateway,
    private readonly hashGateway: IHashGateway,
  ) {}

  async execute({
    email,
    password,
  }: SignInUseCase.InputDTO): Promise<SignInUseCase.OutputDTO> {
    const existingUser = await this.usersRepository.findUserByEmail(email)

    if (!existingUser) {
      throw new UnauthorizedError('Invalid credentials')
    }

    const isPasswordValid = await this.hashGateway.compare(
      password,
      existingUser.password,
    )

    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid credentials')
    }

    const accessToken = this.authGateway.generate(existingUser.id)

    return {
      accessToken,
    }
  }
}

export namespace SignInUseCase {
  export type InputDTO = {
    email: string
    password: string
  }

  export type OutputDTO = {
    accessToken: string
  }
}
