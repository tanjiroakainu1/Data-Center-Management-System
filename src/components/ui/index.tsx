import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { X, CheckCircle, AlertCircle, Info, Edit, Trash2, AlertTriangle, Search, Inbox } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  const sizeClass = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl' }[size]

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" onClick={onClose} />
      <div className={`relative bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl shadow-slate-900/20 ring-1 ring-black/5 w-full ${sizeClass} max-h-[92vh] sm:max-h-[90vh] overflow-y-auto animate-slide-in`}>
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-sm z-10">
          <h3 className="text-base sm:text-lg font-bold text-gray-900 pr-4 tracking-tight">{title}</h3>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="px-5 sm:px-6 py-5 sm:py-6">{children}</div>
      </div>
    </div>
  )
}

interface ConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmLabel?: string
}

export function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Delete' }: ConfirmDialogProps) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-[55] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl shadow-slate-900/20 ring-1 ring-black/5 w-full max-w-sm p-6 animate-slide-in">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-2xl bg-gradient-to-br from-red-50 to-red-100 ring-1 ring-red-200/50 shrink-0">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight">{title}</h3>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">{message}</p>
        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
          <Button variant="secondary" onClick={onClose} className="w-full sm:w-auto">Cancel</Button>
          <Button variant="danger" onClick={() => { onConfirm(); onClose() }} className="w-full sm:w-auto">{confirmLabel}</Button>
        </div>
      </div>
    </div>
  )
}

interface ToastProps {
  message: string
  type: 'success' | 'error' | 'info'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3500)
    return () => clearTimeout(timer)
  }, [onClose])

  const styles = {
    success: 'bg-white border-emerald-200/80 text-emerald-800 shadow-emerald-100/50',
    error: 'bg-white border-red-200/80 text-red-800 shadow-red-100/50',
    info: 'bg-white border-emerald-200/80 text-emerald-800 shadow-emerald-100/50',
  }
  const iconStyles = {
    success: 'text-emerald-500 bg-emerald-50',
    error: 'text-red-500 bg-red-50',
    info: 'text-emerald-500 bg-emerald-50',
  }
  const icons = { success: CheckCircle, error: AlertCircle, info: Info }
  const Icon = icons[type]

  return (
    <div className={`fixed top-3 right-3 left-3 sm:left-auto sm:top-5 sm:right-5 z-[60] flex items-center gap-3 px-4 py-3.5 rounded-2xl border shadow-xl backdrop-blur-sm animate-slide-in ${styles[type]}`}>
      <div className={`p-1.5 rounded-xl shrink-0 ${iconStyles[type]}`}>
        <Icon className="w-4 h-4" />
      </div>
      <span className="text-sm font-medium flex-1">{message}</span>
      <button onClick={onClose} className="p-1 rounded-lg opacity-50 hover:opacity-100 hover:bg-gray-100 transition-all"><X className="w-4 h-4" /></button>
    </div>
  )
}

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: ReactNode
  trend?: { value: string; positive: boolean }
  color?: string
}

export function StatCard({ title, value, subtitle, icon, trend, color = 'emerald' }: StatCardProps) {
  const accentBar: Record<string, string> = {
    blue: 'from-emerald-500 to-teal-400',
    green: 'from-emerald-500 to-teal-400',
    emerald: 'from-emerald-500 to-teal-400',
    orange: 'from-orange-500 to-amber-400',
    red: 'from-red-500 to-rose-400',
    purple: 'from-purple-500 to-violet-400',
  }
  const colorMap: Record<string, string> = {
    blue: 'bg-gradient-to-br from-emerald-50 to-emerald-100/80 text-emerald-600 ring-emerald-200/60',
    green: 'bg-gradient-to-br from-emerald-50 to-emerald-100/80 text-emerald-600 ring-emerald-200/60',
    emerald: 'bg-gradient-to-br from-emerald-50 to-emerald-100/80 text-emerald-600 ring-emerald-200/60',
    orange: 'bg-gradient-to-br from-orange-50 to-orange-100/80 text-orange-600 ring-orange-200/60',
    red: 'bg-gradient-to-br from-red-50 to-red-100/80 text-red-600 ring-red-200/60',
    purple: 'bg-gradient-to-br from-purple-50 to-purple-100/80 text-purple-600 ring-purple-200/60',
  }

  return (
    <div className="group relative bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-100/80 p-4 sm:p-5 shadow-sm hover:shadow-lg hover:shadow-gray-200/50 hover:-translate-y-0.5 hover:border-gray-200 transition-all duration-300 overflow-hidden">
      <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${accentBar[color] || accentBar.emerald} opacity-80 group-hover:opacity-100 transition-opacity`} />
      <div className="flex items-start justify-between gap-3 pt-1">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400">{title}</p>
          <p className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-1 sm:mt-1.5 truncate tracking-tight">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-0.5 sm:mt-1 truncate">{subtitle}</p>}
          {trend && (
            <p className={`text-xs mt-1.5 font-semibold inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full ${trend.positive ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'}`}>
              {trend.positive ? '↑' : '↓'} {trend.value}
            </p>
          )}
        </div>
        <div className={`p-2.5 sm:p-3 rounded-2xl ring-1 shrink-0 shadow-sm ${colorMap[color] || colorMap.emerald}`}>{icon}</div>
      </div>
    </div>
  )
}

interface PageHeaderProps {
  title: string
  description?: string
  actions?: ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-start sm:justify-between mb-6 sm:mb-8">
      <div className="min-w-0">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent">{title}</h1>
        {description && <p className="text-gray-500 mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed max-w-2xl">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2 shrink-0 w-full sm:w-auto">{actions}</div>}
    </div>
  )
}

interface SectionCardProps {
  title: string
  icon?: ReactNode
  actions?: ReactNode
  children: ReactNode
  className?: string
}

export function SectionCard({ title, icon, actions, children, className = '' }: SectionCardProps) {
  return (
    <section className={`bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-100/80 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden ${className}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50/80 to-white">
        <h3 className="font-bold text-gray-900 flex items-center gap-2.5 text-sm min-w-0">
          {icon && <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-white shadow-sm ring-1 ring-gray-100">{icon}</span>}
          <span className="truncate">{title}</span>
        </h3>
        {actions && <div className="flex flex-wrap gap-2 shrink-0">{actions}</div>}
      </div>
      <div className="p-0 sm:p-1">{children}</div>
    </section>
  )
}

export function PanelCard({ children, className = '', hover = true }: { children: ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={`panel-card ${hover ? '' : 'hover:shadow-sm hover:border-gray-100/80'} ${className}`}>
      {children}
    </div>
  )
}

interface DataTableProps<T> {
  columns: { key: string; label: string; render?: (item: T) => ReactNode }[]
  data: T[]
  keyField: keyof T
  actions?: (item: T) => ReactNode
}

export function DataTable<T extends object>({ columns, data, keyField, actions }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto -mx-1 sm:mx-0 scrollbar-thin">
      <table className="w-full text-sm min-w-[480px] sm:min-w-0">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/50">
            {columns.map((col) => (
              <th key={col.key} className="px-3 sm:px-4 py-3 text-left text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-400 whitespace-nowrap first:rounded-tl-lg last:rounded-tr-lg">{col.label}</th>
            ))}
            {actions && <th className="px-3 sm:px-4 py-3 text-right text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-400 whitespace-nowrap">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="px-4 py-12 sm:py-16 text-center">
                <EmptyState message="No records found" />
              </td>
            </tr>
          ) : (
            data.map((item, idx) => (
              <tr key={String(item[keyField])} className={`border-b border-gray-50 hover:bg-gradient-to-r hover:from-emerald-50/40 hover:to-transparent transition-colors ${idx % 2 === 1 ? 'bg-gray-50/30' : ''} ${idx === data.length - 1 ? 'border-b-0' : ''}`}>
                {columns.map((col) => (
                  <td key={col.key} className="px-3 sm:px-4 py-3.5 text-gray-700 text-xs sm:text-sm">
                    {col.render ? col.render(item) : String((item as Record<string, unknown>)[col.key] ?? '')}
                  </td>
                ))}
                {actions && <td className="px-3 sm:px-4 py-3.5 text-right whitespace-nowrap">{actions(item)}</td>}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export function TableActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="inline-flex gap-1 justify-end">
      <button
        onClick={onEdit}
        className="inline-flex items-center gap-1 p-2 sm:px-3 sm:py-1.5 text-xs font-semibold text-emerald-600 hover:bg-emerald-50 rounded-xl ring-1 ring-emerald-100/50 hover:ring-emerald-200 hover:-translate-y-0.5 transition-all shadow-sm hover:shadow"
        title="Edit"
        aria-label="Edit"
      >
        <Edit className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Edit</span>
      </button>
      <button
        onClick={onDelete}
        className="inline-flex items-center gap-1 p-2 sm:px-3 sm:py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl ring-1 ring-red-100/50 hover:ring-red-200 hover:-translate-y-0.5 transition-all shadow-sm hover:shadow"
        title="Delete"
        aria-label="Delete"
      >
        <Trash2 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Delete</span>
      </button>
    </div>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    active: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    inactive: 'bg-gray-50 text-gray-600 ring-gray-200/80',
    online: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    offline: 'bg-red-50 text-red-700 ring-red-200/80',
    maintenance: 'bg-amber-50 text-amber-700 ring-amber-200/80',
    pending: 'bg-amber-50 text-amber-700 ring-amber-200/80',
    'in-progress': 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    approved: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    open: 'bg-orange-50 text-orange-700 ring-orange-200/80',
    healthy: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    warning: 'bg-amber-50 text-amber-700 ring-amber-200/80',
    critical: 'bg-red-50 text-red-700 ring-red-200/80',
    available: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    full: 'bg-red-50 text-red-700 ring-red-200/80',
    low: 'bg-gray-50 text-gray-600 ring-gray-200/80',
    medium: 'bg-amber-50 text-amber-700 ring-amber-200/80',
    high: 'bg-orange-50 text-orange-700 ring-orange-200/80',
    info: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    submitted: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    failed: 'bg-red-50 text-red-700 ring-red-200/80',
  }
  const dotColors: Record<string, string> = {
    active: 'bg-emerald-500', online: 'bg-emerald-500', completed: 'bg-emerald-500', approved: 'bg-emerald-500',
    healthy: 'bg-emerald-500', available: 'bg-emerald-500', submitted: 'bg-emerald-500',
    offline: 'bg-red-500', critical: 'bg-red-500', failed: 'bg-red-500', full: 'bg-red-500',
    maintenance: 'bg-amber-500', pending: 'bg-amber-500', warning: 'bg-amber-500', medium: 'bg-amber-500',
    'in-progress': 'bg-emerald-500', info: 'bg-emerald-500',
    open: 'bg-orange-500', high: 'bg-orange-500',
  }
  const dot = dotColors[status] || 'bg-gray-400'
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize ring-1 ${styles[status] || 'bg-gray-50 text-gray-600 ring-gray-200/80'}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot} animate-pulse-soft`} />
      {status.replace(/-/g, ' ')}
    </span>
  )
}

export type ButtonVariant =
  | 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline' | 'glass' | 'home'
  | 'glass-dark' | 'cta' | 'cta-outline' | 'cta-ghost'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

const buttonVariants: Record<string, string> = {
  primary:
    'relative overflow-hidden bg-gradient-to-r from-primary-600 via-primary-600 to-primary-700 text-white hover:from-primary-500 hover:via-primary-600 hover:to-primary-700 shadow-lg shadow-primary-600/30 hover:shadow-xl hover:shadow-primary-600/40 ring-1 ring-primary-500/25 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] btn-shine',
  secondary:
    'bg-white text-gray-700 border border-gray-200/90 hover:bg-gray-50 hover:border-gray-300 shadow-sm hover:shadow-md ring-1 ring-gray-100/80 hover:-translate-y-0.5 active:scale-[0.98]',
  danger:
    'relative overflow-hidden bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-500 hover:to-red-700 shadow-lg shadow-red-600/30 hover:shadow-xl hover:shadow-red-600/40 ring-1 ring-red-500/25 hover:-translate-y-0.5 active:scale-[0.98] btn-shine',
  ghost:
    'text-gray-600 hover:bg-gray-100 hover:text-gray-900 active:scale-[0.98]',
  outline:
    'bg-transparent text-primary-600 ring-2 ring-primary-500/25 hover:bg-primary-50 hover:ring-primary-500/45 hover:-translate-y-0.5 active:scale-[0.98]',
  glass:
    'bg-white/10 backdrop-blur-md text-white ring-1 ring-white/25 hover:bg-white/15 hover:ring-white/40 shadow-lg shadow-black/10 hover:-translate-y-0.5 active:scale-[0.98]',
  'glass-dark':
    'bg-slate-900/20 backdrop-blur-md text-gray-200 ring-1 ring-white/15 hover:bg-white/10 hover:text-white hover:ring-white/30 shadow-lg hover:-translate-y-0.5 active:scale-[0.98]',
  home:
    'bg-gradient-to-br from-gray-50 to-white text-gray-700 ring-1 ring-gray-200/90 hover:ring-gray-300 hover:shadow-md shadow-sm hover:-translate-y-0.5 active:scale-[0.98]',
  cta:
    'relative overflow-hidden bg-gradient-to-r from-primary-600 via-emerald-600 to-primary-700 text-white hover:from-primary-500 hover:via-emerald-500 hover:to-primary-600 shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-emerald-500/30 ring-1 ring-white/20 hover:-translate-y-0.5 active:scale-[0.98] btn-shine',
  'cta-outline':
    'bg-white text-gray-800 ring-1 ring-gray-200/90 hover:ring-gray-300 shadow-sm hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98]',
  'cta-ghost':
    'text-white ring-1 ring-white/30 hover:bg-white/10 hover:ring-white/50 hover:-translate-y-0.5 active:scale-[0.98]',
}

const buttonSizes: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-xl gap-1.5',
  md: 'px-4 py-2.5 text-sm rounded-xl gap-1.5',
  lg: 'px-5 py-3 text-sm rounded-2xl gap-2',
  xl: 'px-7 py-3.5 text-base rounded-2xl gap-2.5 font-bold',
}

export function getButtonClasses(variant: ButtonVariant | string = 'primary', size: ButtonSize = 'md'): string {
  const base =
    'inline-flex items-center justify-center font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 disabled:shadow-none'
  return `${base} ${buttonVariants[variant] || buttonVariants.primary} ${buttonSizes[size]}`
}

export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }: {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${getButtonClasses(variant, size)} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export function BtnLink({
  to,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: {
  to: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} & Omit<React.ComponentProps<typeof Link>, 'to'>) {
  return (
    <Link to={to} className={`${getButtonClasses(variant, size)} ${className}`} {...props}>
      {children}
    </Link>
  )
}

export function Input({ label, ...props }: { label?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      {label && <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>}
      <input
        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white shadow-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 focus:shadow-md focus:shadow-primary-500/5 outline-none transition-all placeholder:text-gray-400"
        {...props}
      />
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder = 'Search...' }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      <input
        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-2xl text-sm bg-white/90 backdrop-blur-sm shadow-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 focus:shadow-md outline-none transition-all placeholder:text-gray-400"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export function Select({ label, options, ...props }: { label?: string; options: { value: string; label: string }[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      {label && <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>}
      <select
        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white shadow-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
        {...props}
      >
        {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
    </div>
  )
}

export function Textarea({ label, ...props }: { label?: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      {label && <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>}
      <textarea
        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white shadow-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none resize-none transition-all placeholder:text-gray-400"
        rows={3}
        {...props}
      />
    </div>
  )
}

export function ProgressBar({ value, max = 100, color = 'emerald' }: { value: number; max?: number; color?: string }) {
  const pct = Math.min((value / max) * 100, 100)
  const barColor = pct > 85 ? 'from-red-500 to-red-400' : pct > 70 ? 'from-amber-500 to-amber-400' : {
    blue: 'from-emerald-500 to-teal-400', green: 'from-emerald-500 to-teal-400', emerald: 'from-emerald-500 to-teal-400', orange: 'from-orange-500 to-amber-400', red: 'from-red-500 to-rose-400', purple: 'from-purple-500 to-violet-400',
  }[color] || 'from-emerald-500 to-teal-400'

  return (
    <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden shadow-inner">
      <div className={`h-2.5 rounded-full bg-gradient-to-r transition-all duration-700 ease-out ${barColor}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="py-8 flex flex-col items-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-gray-50 ring-1 ring-gray-100 flex items-center justify-center">
        <Inbox className="w-5 h-5 text-gray-300" />
      </div>
      <p className="text-gray-400 text-sm font-medium">{message}</p>
    </div>
  )
}
