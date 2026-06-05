import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Server, Menu, X, LogIn, UserPlus, Home } from 'lucide-react'
import { BtnLink } from '../ui'
import { APP } from '../../config/app'

const navLinks = [
  { to: '/#how-it-works', label: 'How It Works' },
  { to: '/#roles', label: 'Roles' },
  { to: '/#features', label: 'Features' },
]

export function PublicNavbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-sm font-semibold transition-all px-3 py-2 rounded-xl ${
      isActive
        ? 'text-primary-600 bg-primary-50 ring-1 ring-primary-100'
        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50/80'
    }`

  return (
    <header className="sticky top-0 z-40 landing-glass-nav safe-area-padding">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-[4.25rem]">
          <Link to="/" className="flex items-center gap-2.5 group min-w-0">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/30 ring-1 ring-white/60 group-hover:scale-105 group-hover:shadow-primary-500/40 transition-all duration-300">
              <Server className="w-5 h-5 text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-gray-900 tracking-tight text-sm sm:text-base truncate">{APP.shortName}</p>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium truncate hidden sm:block">{APP.name}</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={linkClass}>
              <span className="flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5" />
                Home
              </span>
            </NavLink>
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <BtnLink to="/login" variant="secondary" size="md">
              <LogIn className="w-4 h-4" />
              Sign In
            </BtnLink>
            <BtnLink to="/register" variant="cta" size="md">
              <UserPlus className="w-4 h-4" />
              Get Started
            </BtnLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden p-2.5 rounded-xl text-gray-600 hover:bg-gray-100 transition-all ring-1 ring-gray-200/60 hover:ring-gray-300"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 animate-slide-in">
            <nav className="flex flex-col gap-1 pt-2 border-t border-gray-100">
              <NavLink
                to="/"
                end
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Home className="w-4 h-4" />
                Home
              </NavLink>
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="grid grid-cols-2 gap-2.5 pt-3 mt-2 border-t border-gray-100">
                <BtnLink to="/login" variant="secondary" size="lg" className="w-full" onClick={() => setOpen(false)}>
                  <LogIn className="w-4 h-4" />
                  Sign In
                </BtnLink>
                <BtnLink to="/register" variant="cta" size="lg" className="w-full" onClick={() => setOpen(false)}>
                  <UserPlus className="w-4 h-4" />
                  Register
                </BtnLink>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
