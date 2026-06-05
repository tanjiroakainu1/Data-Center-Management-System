import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, UserPlus, Home, CheckCircle2 } from 'lucide-react'
import { useAuth, getRoleDashboardPath } from '../context/AuthContext'
import { ROLE_CONFIGS } from '../config/roles'
import { APP } from '../config/app'
import { Button, BtnLink, Input, Select } from '../components/ui'
import { PublicAuthShell } from '../components/layout/PublicAuthShell'
import { AuthCardBrand, AuthSwitchLink } from '../components/auth/AuthBrand'
import { roleIcons, roleAccentClasses } from './auth/constants'
import type { UserRole } from '../types'

const signupPerks = [
  'Instant access to your role dashboard',
  'Full CRUD on servers, maintenance & more',
  'Live charts and operational analytics',
]

export function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState<UserRole>('technician')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const roleOptions = Object.values(ROLE_CONFIGS).map((r) => ({
    value: r.id,
    label: r.label,
  }))

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    const result = register({ name, email, password, role })
    if (result.success && result.user) {
      setSuccess('Welcome to DCMS! Redirecting to your dashboard…')
      setTimeout(() => navigate(getRoleDashboardPath(result.user!.role), { replace: true }), 800)
    } else {
      setError(result.error || 'Registration failed')
    }
  }

  const SelectedIcon = roleIcons[role]
  const accent = roleAccentClasses[role]

  return (
    <PublicAuthShell
      pageTitle="Create Your Account"
      pageSubtitle={`Join ${APP.shortName} — ${APP.name}`}
    >
      <AuthCardBrand />

      <div className="p-5 sm:p-8">
        <ul className="mb-5 space-y-2">
          {signupPerks.map((perk) => (
            <li key={perk} className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{perk}</span>
            </li>
          ))}
        </ul>

        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200/80 rounded-xl text-sm text-red-700 font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 px-4 py-3 bg-emerald-50 border border-emerald-200/80 rounded-xl text-sm text-emerald-700 font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            {success}
          </div>
        )}

        <div className={`mb-5 flex items-center gap-3 p-3.5 rounded-2xl ring-1 ${accent.ring} ${accent.badge}`}>
          <div className="p-2 rounded-xl bg-white/80 shadow-sm">
            <SelectedIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide opacity-70">Selected Role</p>
            <p className="font-bold text-sm truncate">{ROLE_CONFIGS[role].label}</p>
            <p className="text-xs opacity-80 truncate">{ROLE_CONFIGS[role].description}</p>
          </div>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            required
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
          />
          <Select
            label="Role"
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            options={roleOptions}
          />
          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              required
              minLength={6}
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
          <Input
            label="Confirm Password"
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter your password"
            required
            minLength={6}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <BtnLink to="/" variant="home" size="lg" className="w-full order-2 sm:order-1">
              <Home className="w-4 h-4" />
              Back to Home
            </BtnLink>
            <Button type="submit" size="lg" className="w-full order-1 sm:order-2">
              <UserPlus className="w-4 h-4" />
              Join {APP.shortName}
            </Button>
          </div>
        </form>

        <AuthSwitchLink prompt="Already have an account?" linkText="Sign in to DCMS" to="/login" />
      </div>
    </PublicAuthShell>
  )
}
