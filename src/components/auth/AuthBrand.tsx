import { Link } from 'react-router-dom'
import { Server, Sparkles } from 'lucide-react'
import { APP } from '../../config/app'

interface AuthBrandHeaderProps {
  pageTitle: string
  pageSubtitle: string
}

export function AuthBrandHeader({ pageTitle, pageSubtitle }: AuthBrandHeaderProps) {
  return (
    <div className="text-center mb-6 sm:mb-8">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 ring-1 ring-emerald-400/25 text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-4">
        <Sparkles className="w-3 h-3 text-emerald-400" />
        {APP.shortName}
      </div>

      <Link
        to="/"
        className="inline-flex items-center justify-center w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-3xl bg-gradient-to-br from-emerald-500 to-primary-800 mb-4 shadow-2xl shadow-emerald-900/40 ring-1 ring-white/20 animate-float hover:scale-105 transition-transform"
      >
        <Server className="w-8 h-8 text-white" />
      </Link>

      <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-tight px-2">
        {APP.name}
      </h1>
      <p className="text-emerald-200/70 text-xs sm:text-sm font-medium mt-1.5 max-w-sm mx-auto">
        {APP.tagline}
      </p>

      <div className="flex items-center gap-3 justify-center mt-5 sm:mt-6 mb-4">
        <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-emerald-400/40" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400/80">Secure Access</span>
        <div className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-emerald-400/40" />
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-white">{pageTitle}</h2>
      <p className="text-gray-400 mt-1.5 text-sm sm:text-base max-w-xs mx-auto leading-relaxed">{pageSubtitle}</p>
    </div>
  )
}

export function AuthCardBrand() {
  return (
    <div className="relative px-5 sm:px-8 py-4 bg-gradient-to-r from-emerald-50 via-teal-50/80 to-emerald-50 border-b border-emerald-100/80">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.08),transparent_70%)] pointer-events-none" />
      <div className="relative flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-md shadow-emerald-500/25 ring-1 ring-white/50 shrink-0">
          <Server className="w-5 h-5 text-white" />
        </div>
        <div className="min-w-0 text-left">
          <p className="font-extrabold text-gray-900 text-sm sm:text-base tracking-tight leading-tight">
            <span className="text-emerald-600">{APP.shortName}</span>
            <span className="text-gray-400 font-semibold mx-1.5">·</span>
            <span className="text-gray-800">{APP.name}</span>
          </p>
          <p className="text-[11px] sm:text-xs text-gray-500 mt-1 leading-snug">
            {APP.description}
          </p>
        </div>
      </div>
    </div>
  )
}

export function AuthSwitchLink({
  prompt,
  linkText,
  to,
}: {
  prompt: string
  linkText: string
  to: string
}) {
  return (
    <div className="mt-6 pt-5 border-t border-gray-100">
      <p className="text-center text-sm text-gray-500">
        {prompt}{' '}
        <Link
          to={to}
          className="font-bold text-primary-600 hover:text-primary-700 underline-offset-2 hover:underline"
        >
          {linkText}
        </Link>
      </p>
    </div>
  )
}
