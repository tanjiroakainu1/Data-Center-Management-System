import { Shield, Activity, Settings, Wrench } from 'lucide-react'
import type { UserRole } from '../../types'

export const roleIcons: Record<UserRole, React.ComponentType<{ className?: string }>> = {
  'super-admin': Shield,
  'data-center-manager': Activity,
  'system-administrator': Settings,
  technician: Wrench,
}

export const quickAccessBase =
  'group flex items-center gap-3 px-4 py-3.5 rounded-2xl border text-white transition-all duration-300 shadow-lg hover:scale-[1.02] hover:-translate-y-1 active:scale-[0.98] ring-1 ring-white/15 hover:ring-white/25 hover:shadow-2xl'

export const roleButtonStyles: Record<UserRole, string> = {
  'super-admin': `${quickAccessBase} bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 border-purple-400/30 shadow-purple-900/40`,
  'data-center-manager': `${quickAccessBase} bg-gradient-to-br from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 border-teal-400/30 shadow-teal-900/40`,
  'system-administrator': `${quickAccessBase} bg-gradient-to-br from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 border-emerald-400/30 shadow-emerald-900/40`,
  technician: `${quickAccessBase} bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 border-orange-400/30 shadow-orange-900/40`,
}

export const roleAccentClasses: Record<UserRole, { ring: string; badge: string; dot: string }> = {
  'super-admin': { ring: 'ring-purple-200', badge: 'bg-purple-50 text-purple-700', dot: 'bg-purple-500' },
  'data-center-manager': { ring: 'ring-teal-200', badge: 'bg-teal-50 text-teal-700', dot: 'bg-teal-500' },
  'system-administrator': { ring: 'ring-emerald-200', badge: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  technician: { ring: 'ring-orange-200', badge: 'bg-orange-50 text-orange-700', dot: 'bg-orange-500' },
}
