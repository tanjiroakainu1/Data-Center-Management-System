import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, LogIn, Home, ShieldCheck } from 'lucide-react'
import { useAuth, getRoleDashboardPath } from '../context/AuthContext'
import { ROLE_CONFIGS } from '../config/roles'
import { getQuickAccessUsers } from '../data/userStore'
import { Button, BtnLink, Input } from '../components/ui'
import { PublicAuthShell } from '../components/layout/PublicAuthShell'
import { AuthCardBrand, AuthSwitchLink } from '../components/auth/AuthBrand'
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
      pageTitle="Welcome Back"
      pageSubtitle="Sign in to your Data Center Management System account"
      footer={
        <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-3xl p-4 sm:p-5 ring-1 ring-emerald-400/15 shadow-xl shadow-emerald-900/10">
          <div className="flex items-center justify-center gap-2 mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <p className="text-sm text-white font-bold tracking-tight">Quick Access — Demo Roles</p>
          </div>
          <p className="text-xs text-gray-400 text-center mb-4">One-click login to explore each DCMS workspace</p>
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
      <AuthCardBrand />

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
            placeholder="you@company.com"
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
              aria-label={showPassword ? 'Hide password' : 'Show password'}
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
              Sign In to DCMS
            </Button>
          </div>
        </form>

        <AuthSwitchLink prompt="Don't have an account?" linkText="Register for DCMS" to="/register" />
      </div>
    </PublicAuthShell>
  )
}
