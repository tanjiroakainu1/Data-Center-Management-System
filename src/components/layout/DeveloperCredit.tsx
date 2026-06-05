import { Code2, Sparkles } from 'lucide-react'
import { DEVELOPER } from '../../config/developer'
import { APP } from '../../config/app'

type Variant = 'dark' | 'light' | 'footer'

interface DeveloperCreditProps {
  variant?: Variant
  className?: string
}

export function DeveloperCredit({ variant = 'light', className = '' }: DeveloperCreditProps) {
  if (variant === 'dark') {
    return (
      <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] ring-1 ring-white/10 px-3 py-3 transition-all hover:ring-white/20 hover:from-white/10 ${className}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-teal-500/5 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <div className="relative flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-400 flex items-center justify-center text-xs font-extrabold text-white shadow-lg shadow-emerald-900/40 ring-2 ring-white/20">
              {DEVELOPER.initials}
            </div>
            <Sparkles className="absolute -top-1 -right-1 w-3.5 h-3.5 text-amber-300 animate-pulse-soft" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 flex items-center gap-1">
              <Code2 className="w-3 h-3 text-emerald-400/80" />
              {DEVELOPER.role}
            </p>
            <p className="text-sm font-bold truncate bg-gradient-to-r from-white via-emerald-100 to-teal-200 bg-clip-text text-transparent">
              {DEVELOPER.name}
            </p>
            <p className="text-[10px] text-gray-500 truncate font-medium">{DEVELOPER.tagline}</p>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'footer') {
    return (
      <footer className={`mt-8 sm:mt-10 pt-6 border-t border-gray-200/60 ${className}`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 via-emerald-600 to-teal-400 flex items-center justify-center text-[10px] font-extrabold text-white shadow-md shadow-primary-500/20 ring-2 ring-white">
              {DEVELOPER.initials}
            </div>
            <div className="text-center sm:text-left">
              <p className="text-xs text-gray-400 font-medium">
                Developed by{' '}
                <span className="font-bold bg-gradient-to-r from-primary-600 to-emerald-600 bg-clip-text text-transparent">
                  {DEVELOPER.name}
                </span>
              </p>
              <p className="text-[10px] text-gray-400 flex items-center justify-center sm:justify-start gap-1 mt-0.5">
                <Code2 className="w-3 h-3" />
                {DEVELOPER.tagline} · © {DEVELOPER.year} {APP.shortName}
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 ring-1 ring-gray-100 text-[10px] font-mono text-gray-400">
            <span className="text-emerald-500">&lt;</span>
            <span className="text-gray-600">{DEVELOPER.name.split(' ')[0]}</span>
            <span className="text-gray-400">/</span>
            <span className="text-primary-600">{APP.shortName}</span>
            <span className="text-emerald-500">/&gt;</span>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <div className={`text-center ${className}`}>
      <div className="inline-flex flex-col items-center gap-3 px-5 py-4 rounded-3xl bg-white/5 backdrop-blur-md ring-1 ring-white/10 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-600 to-teal-400 flex items-center justify-center text-sm font-extrabold text-white shadow-xl shadow-emerald-900/30 ring-2 ring-white/25">
              {DEVELOPER.initials}
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-lg bg-slate-900 ring-2 ring-white/20 flex items-center justify-center">
              <Code2 className="w-3 h-3 text-emerald-300" />
            </div>
          </div>
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              {DEVELOPER.role}
            </p>
            <p className="text-base sm:text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-emerald-100 to-teal-200 bg-clip-text text-transparent">
              {DEVELOPER.name}
            </p>
          </div>
        </div>
        <p className="text-xs text-gray-400 font-medium">{DEVELOPER.tagline}</p>
        <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500">
          <span className="text-emerald-400">&lt;</span>
          <span className="text-gray-300">build</span>
          <span className="text-teal-400">=</span>
          <span className="text-emerald-400">&quot;{DEVELOPER.name}&quot;</span>
          <span className="text-emerald-400">/&gt;</span>
        </div>
      </div>
      <p className="mt-4 text-[10px] text-gray-500 font-medium">© {DEVELOPER.year} {APP.name}</p>
    </div>
  )
}
