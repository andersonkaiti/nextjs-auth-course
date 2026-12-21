import { randomUUIDv7 } from 'node:crypto'

interface IUserParams {
  id?: string
  name: string
  email: string
  password: string
}

export class User {
  public id: string = randomUUIDv7()
  declare public name: string
  declare public email: string
  declare public password: string

  constructor(params: IUserParams) {
    Object.assign(this, params)
  }

  get profile() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
    }
  }
}
