import { HttpError } from './error'

export class UnauthorizedError extends HttpError {
  public statusCode: number = 409
}
