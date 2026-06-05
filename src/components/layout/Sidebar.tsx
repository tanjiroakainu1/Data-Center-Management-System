import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, LogOut, Server, X } from 'lucide-react'
import { useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { navIconMap, roleAccent, roleAccentRing, roleActiveNav, SIDEBAR_WIDTH } from './navIcons'
import { DeveloperCredit } from './DeveloperCredit'

interface SidebarProps {
  mobileOpen: boolean
  onClose: () => void
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const { user, logout, roleConfig } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    onClose()
  }, [location.pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  if (!user || !roleConfig) return null

  const accent = roleAccent[roleConfig.color] || roleAccent.blue
  const accentRing = roleAccentRing[roleConfig.color] || roleAccentRing.blue
  const activeNav = roleActiveNav[roleConfig.color] || roleActiveNav.blue

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? `${activeNav} text-white shadow-lg shadow-black/20 ring-1 ring-white/10`
        : 'text-gray-400 hover:bg-white/8 hover:text-white hover:translate-x-0.5'
    }`

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-900/70 backdrop-blur-md transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 ${SIDEBAR_WIDTH} bg-gradient-to-b from-slate-850 via-slate-900 to-slate-850 text-white flex flex-col
          transform transition-transform duration-300 ease-out
          lg:translate-x-0 lg:static lg:z-auto lg:shrink-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          border-r border-white/5 shadow-2xl lg:shadow-none
          pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]`}
        aria-label="Sidebar navigation"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.08),transparent_50%)] pointer-events-none" />

        <div className="relative flex items-center justify-between px-4 py-5 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center shadow-lg shadow-black/30 shrink-0 ring-1 ring-white/20`}>
              <Server className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-sm tracking-tight truncate">DCMS</p>
              <p className="text-xs text-gray-400 truncate font-medium">{roleConfig.label}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-all"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="relative flex-1 overflow-y-auto px-3 py-4 space-y-1 scrollbar-thin">
          <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">Main</p>
          <NavLink to={roleConfig.dashboardPath} end className={navLinkClass}>
            <LayoutDashboard className="w-4 h-4 shrink-0 opacity-80 group-hover:opacity-100" />
            <span>Dashboard</span>
          </NavLink>

          <p className="px-3 mt-6 mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">Features</p>
          {roleConfig.features.map((feature) => {
            const Icon = navIconMap[feature.icon] || Server
            return (
              <NavLink key={feature.id} to={feature.path} className={navLinkClass} title={feature.description}>
                <Icon className="w-4 h-4 shrink-0 opacity-80 group-hover:opacity-100" />
                <span className="truncate">{feature.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="relative shrink-0 p-3 border-t border-white/5 space-y-2">
          <DeveloperCredit variant="dark" />
          <div className={`flex items-center gap-3 px-3 py-3 rounded-2xl bg-white/5 backdrop-blur-sm ring-1 ${accentRing}`}>
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center text-sm font-bold shrink-0 shadow-md ring-1 ring-white/20`}>
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-xs text-gray-400 truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-300 bg-red-500/10 ring-1 ring-red-500/20 hover:bg-red-500/15 hover:text-red-200 hover:ring-red-400/30 hover:-translate-y-0.5 transition-all"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}
