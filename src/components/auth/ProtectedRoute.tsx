import { Navigate, useLocation } from 'react-router-dom'
import { useAuth, getRoleDashboardPath } from '../../context/AuthContext'
import type { UserRole } from '../../types'

export function ProtectedRoute({ children, allowedRole }: { children: React.ReactNode; allowedRole?: UserRole }) {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={getRoleDashboardPath(user.role)} replace />
  }

  return <>{children}</>
}
