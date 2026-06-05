import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { User, UserRole } from '../types'
import { ROLE_CONFIGS } from '../config/roles'
import {
  authenticateUser,
  registerUser,
  type RegisterInput,
} from '../data/userStore'

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => { success: boolean; error?: string; user?: User }
  register: (input: RegisterInput) => { success: boolean; error?: string; user?: User }
  logout: () => void
  isAuthenticated: boolean
  roleConfig: typeof ROLE_CONFIGS[string] | null
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = sessionStorage.getItem('dcms_user')
    return stored ? JSON.parse(stored) : null
  })

  const login = useCallback((email: string, password: string) => {
    const authUser = authenticateUser(email, password)
    if (authUser) {
      setUser(authUser)
      sessionStorage.setItem('dcms_user', JSON.stringify(authUser))
      return { success: true, user: authUser }
    }
    const exists = email.trim()
    if (!exists || !password) {
      return { success: false, error: 'Email and password are required' }
    }
    return { success: false, error: 'Invalid email or password, or account is inactive' }
  }, [])

  const register = useCallback((input: RegisterInput) => {
    const result = registerUser(input)
    if (result.success && result.user) {
      setUser(result.user)
      sessionStorage.setItem('dcms_user', JSON.stringify(result.user))
    }
    return result
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    sessionStorage.removeItem('dcms_user')
  }, [])

  const roleConfig = user ? ROLE_CONFIGS[user.role] : null

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user, roleConfig }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

export function getRoleDashboardPath(role: UserRole): string {
  return ROLE_CONFIGS[role].dashboardPath
}
