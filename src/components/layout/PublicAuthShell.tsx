import { Link } from 'react-router-dom'
import { Server, Home } from 'lucide-react'
import { BtnLink } from '../ui'
import { DeveloperCredit } from './DeveloperCredit'

interface PublicAuthShellProps {
  title: string
  subtitle: string
  children: React.ReactNode
  footer?: React.ReactNode
}

export function PublicAuthShell({ title, subtitle, children, footer }: PublicAuthShellProps) {
  return (
    <div className="min-h-screen min-h-[100dvh] relative overflow-hidden flex items-center justify-center p-3 sm:p-4 safe-area-padding">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-850 via-slate-900 to-primary-800" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(139,92,246,0.12),transparent_50%)]" />
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <BtnLink
        to="/"
        variant="glass"
        size="md"
        className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10"
      >
        <Home className="w-4 h-4" />
        <span className="hidden sm:inline">Back to Home</span>
        <span className="sm:hidden">Home</span>
      </BtnLink>

      <div className="relative w-full max-w-lg animate-fade-up">
        <div className="text-center mb-6 sm:mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-3xl bg-gradient-to-br from-primary-500 to-primary-700 mb-4 shadow-2xl shadow-primary-900/40 ring-1 ring-white/20 animate-float hover:scale-105 transition-transform">
            <Server className="w-8 h-8 text-white" />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white px-2 tracking-tight">{title}</h1>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">{subtitle}</p>
        </div>

        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/20 ring-1 ring-white/20 overflow-hidden">
          {children}
        </div>

        {footer}

        <DeveloperCredit variant="light" className="mt-8" />
      </div>
    </div>
  )
}
