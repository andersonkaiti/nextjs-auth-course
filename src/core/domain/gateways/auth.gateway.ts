export interface IAuthGateway {
  generate(sub: string): string
  verify(token: string): string | null
}
