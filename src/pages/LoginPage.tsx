import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, LogIn, Home } from 'lucide-react'
import { useAuth, getRoleDashboardPath } from '../context/AuthContext'
import { ROLE_CONFIGS } from '../config/roles'
import { getQuickAccessUsers } from '../data/userStore'
import { Button, BtnLink, Input } from '../components/ui'
import { PublicAuthShell } from '../components/layout/PublicAuthShell'
import { roleIcons, roleButtonStyles } from './auth/constants'
import type { UserRole } from '../types'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const quickAccessUsers = getQuickAccessUsers()
  const fromPath = (location.state as { from?: { pathname?: string } })?.from?.pathname

  const navigateAfterAuth = (userRole: UserRole) => {
    if (fromPath && fromPath !== '/login' && fromPath !== '/register') {
      navigate(fromPath, { replace: true })
    } else {
      navigate(getRoleDashboardPath(userRole), { replace: true })
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const result = login(email, password)
    if (result.success && result.user) {
      navigateAfterAuth(result.user.role)
    } else {
      setError(result.error || 'Login failed')
    }
  }

  const quickAccess = (userEmail: string, userPassword: string, userRole: UserRole) => {
    setError('')
    setEmail(userEmail)
    setPassword(userPassword)
    const result = login(userEmail, userPassword)
    if (result.success && result.user) {
      navigateAfterAuth(userRole)
    } else {
      setError(result.error || 'Quick access login failed')
    }
  }

  return (
    <PublicAuthShell
      title="Welcome Back"
      subtitle="Sign in to access your role dashboard"
      footer={
        <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-3xl p-4 sm:p-5 ring-1 ring-white/10 shadow-xl">
          <p className="text-sm text-white text-center mb-1 font-bold tracking-tight">Quick Access — Demo Roles</p>
          <p className="text-xs text-gray-400 text-center mb-4">One-click login to explore each workspace</p>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2 sm:gap-3">
            {quickAccessUsers.map((u) => {
              const config = ROLE_CONFIGS[u.role]
              const Icon = roleIcons[u.role]
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => quickAccess(u.email, u.password, u.role)}
                  className={roleButtonStyles[u.role]}
                >
                  <div className="p-2 rounded-xl bg-white/20 ring-1 ring-white/20 group-hover:bg-white/30 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <span className="font-bold text-sm block">{config.label}</span>
                    <span className="text-white/70 text-xs block truncate">{u.email}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      }
    >
      <div className="p-5 sm:p-8">
        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200/80 rounded-xl text-sm text-red-700 font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <BtnLink to="/" variant="home" size="lg" className="w-full order-2 sm:order-1">
              <Home className="w-4 h-4" />
              Back to Home
            </BtnLink>
            <Button type="submit" size="lg" className="w-full order-1 sm:order-2">
              <LogIn className="w-4 h-4" />
              Sign In
            </Button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-700 underline-offset-2 hover:underline">
            Create one here
          </Link>
        </p>
      </div>
    </PublicAuthShell>
  )
}
