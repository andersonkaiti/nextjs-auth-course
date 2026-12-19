export interface IAuthGateway {
  generate(sub: string): string
}
