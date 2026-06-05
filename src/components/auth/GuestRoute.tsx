import { Navigate } from 'react-router-dom'
import { useAuth, getRoleDashboardPath } from '../../context/AuthContext'

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuth()
  if (isAuthenticated && user) {
    return <Navigate to={getRoleDashboardPath(user.role)} replace />
  }
  return <>{children}</>
}
