import { Home } from 'lucide-react'
import { BtnLink } from '../ui'
import { DeveloperCredit } from './DeveloperCredit'
import { AuthBrandHeader } from '../auth/AuthBrand'

interface PublicAuthShellProps {
  pageTitle: string
  pageSubtitle: string
  children: React.ReactNode
  footer?: React.ReactNode
}

export function PublicAuthShell({ pageTitle, pageSubtitle, children, footer }: PublicAuthShellProps) {
  return (
    <div className="min-h-screen min-h-[100dvh] relative overflow-hidden flex items-center justify-center p-3 sm:p-4 safe-area-padding">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-850 via-slate-900 to-primary-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(16,185,129,0.18),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(20,184,166,0.14),transparent_50%)]" />
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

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

      <div className="relative w-full max-w-lg animate-fade-up pt-12 sm:pt-0">
        <AuthBrandHeader pageTitle={pageTitle} pageSubtitle={pageSubtitle} />

        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/25 ring-1 ring-white/25 overflow-hidden">
          {children}
        </div>

        {footer}

        <DeveloperCredit variant="light" className="mt-8" />
      </div>
    </div>
  )
}
