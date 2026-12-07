import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { AuthContext, type AuthenticatedUser } from './auth'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthenticatedUser | null>(null)

  const logout = useCallback(() => {
    localStorage.removeItem('access_token')
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, setUser, logout }), [user, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
