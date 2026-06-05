import { Bell, LogOut, Menu } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { APP } from '../../config/app'
import { roleAccent } from './navIcons'

interface HeaderProps {
  onMenuClick: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user, roleConfig, logout } = useAuth()
  const navigate = useNavigate()

  if (!user || !roleConfig) return null

  const accent = roleAccent[roleConfig.color] || roleAccent.blue

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-30 bg-white/75 backdrop-blur-xl border-b border-gray-200/60 shadow-sm shadow-gray-200/50 pt-[env(safe-area-inset-top)]">
      <div className="flex items-center justify-between h-14 sm:h-16 px-4 sm:px-6 lg:px-8 gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2.5 -ml-1 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 ring-1 ring-gray-200/60 transition-all active:scale-95"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0 lg:hidden">
            <p className="text-sm font-bold text-gray-900 truncate tracking-tight">{APP.shortName}</p>
            <p className="text-xs text-gray-500 truncate font-medium">{roleConfig.label}</p>
          </div>
          <div className="hidden lg:block min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate tracking-tight">{APP.shortName}</p>
            <p className="text-xs text-gray-500 truncate font-medium">{roleConfig.label}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            className="relative p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 ring-1 ring-gray-200/60 transition-all active:scale-95"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white animate-pulse-soft" />
          </button>

          <div className="hidden sm:flex items-center gap-2.5 pl-2.5 border-l border-gray-200/80 ml-0.5">
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center text-xs font-bold text-white shadow-md ring-2 ring-white shrink-0`}>
              {user.name.charAt(0)}
            </div>
            <div className="hidden md:block min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate max-w-[120px] lg:max-w-[160px]">{user.name}</p>
              <p className="text-xs text-gray-500 truncate max-w-[120px] lg:max-w-[160px] font-medium">{roleConfig.label}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl text-sm font-semibold text-red-600 bg-red-50 ring-1 ring-red-100/80 hover:bg-red-100 hover:ring-red-200 hover:-translate-y-0.5 transition-all active:scale-95 shadow-sm hover:shadow"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  )
}
