import { SignInUseCase } from '@core/application/use-cases/sign-in.usecase'
import { makeAuthGateway } from './make-auth-gateway'
import { makeHashGateway } from './make-hash-gateway'
import { makeUsersRepository } from './make-users-repository'

export function makeSignInUseCase() {
  return new SignInUseCase(
    makeUsersRepository(),
    makeAuthGateway(),
    makeHashGateway(),
  )
}
