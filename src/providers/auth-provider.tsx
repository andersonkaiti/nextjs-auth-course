'use client'

import type { User } from '@core/domain/entities/user.entity'
import { createContext, type ReactNode } from 'react'

interface IAuthContext {
  user: User['profile']
}

export const AuthContext = createContext<IAuthContext | null>(null)

interface IAuthProviderProps {
  user: User['profile']
  children: ReactNode
}

export function AuthProvider({ user, children }: IAuthProviderProps) {
  return <AuthContext value={{ user }}>{children}</AuthContext>
}
