import { HttpError } from './error'

export class ConflictError extends HttpError {
  public statusCode: number = 409
}
