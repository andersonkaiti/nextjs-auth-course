import { env } from '@config/env'
import type { IUsersRepository } from '@core/domain/repositories/user.repository'
import { compare } from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { UnauthorizedError } from '../errors/unauthorized-error'

export class SignInUseCase {
  constructor(private readonly usersRepository: IUsersRepository) {}

  async execute({
    email,
    password,
  }: SignInUseCase.InputDTO): Promise<SignInUseCase.OutputDTO> {
    const existingUser = await this.usersRepository.findUserByEmail(email)

    if (!existingUser) {
      throw new UnauthorizedError('Invalid credentials')
    }

    const isPasswordValid = await compare(password, existingUser.password)

    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid credentials')
    }

    const accessToken = jwt.sign(
      {
        sub: existingUser.id,
      },
      env.JWT_SECRET,
      {
        expiresIn: '1d',
      },
    )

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
