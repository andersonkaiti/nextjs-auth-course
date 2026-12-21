import { SignUpUseCase } from '@core/application/use-cases/sign-up.usecase'
import { makeHashGateway } from './make-hash-gateway'
import { makeUsersRepository } from './make-users-repository'

export function makeSignUpUseCase() {
  return new SignUpUseCase(makeUsersRepository(), makeHashGateway())
}
