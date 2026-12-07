import { createContext, useContext } from 'react'

export interface AuthenticatedUser {
  id: number
  username: string
  email: string
  role: {
    id: number
    role_name: string
  }
}

export interface AuthContextValue {
  user: AuthenticatedUser | null
  setUser: (user: AuthenticatedUser | null) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function getUserInitials(username: string) {
  const names = username.trim().split(/\s+/).filter(Boolean)
  if (names.length > 1) {
    return names.slice(0, 2).map((name) => name[0]).join('').toUpperCase()
  }
  return (names[0] ?? '').slice(0, 2).toUpperCase()
}
