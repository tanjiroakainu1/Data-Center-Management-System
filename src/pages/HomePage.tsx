import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import {
  Server, ArrowRight, LogIn, UserPlus,
  BarChart3, Zap, HardDrive, ClipboardCheck, Users, Lock, LayoutDashboard, Sparkles,
  CheckCircle2, Shield, Smartphone, Database, LineChart, KeyRound,
  Activity, Settings, Wrench,
} from 'lucide-react'
import { BtnLink } from '../components/ui'
import { PublicNavbar } from '../components/layout/PublicNavbar'
import { DeveloperCredit } from '../components/layout/DeveloperCredit'
import { SectionHeader } from '../components/landing/SectionHeader'
import { HeroPreview } from '../components/landing/HeroPreview'
import { ROLE_CONFIGS } from '../config/roles'
import { roleIcons, roleAccentClasses } from './auth/constants'
import type { UserRole } from '../types'

const flowSteps = [
  {
    step: '01',
    title: 'Create Your Account',
    description: 'Register with your name, email, and pick the role that matches your data center responsibilities.',
    icon: UserPlus,
    gradient: 'from-blue-500 to-cyan-400',
    glow: 'shadow-blue-500/25',
    accent: 'linear-gradient(90deg, #3b82f6, #22d3ee)',
  },
  {
    step: '02',
    title: 'Sign In Securely',
    description: 'Authenticate with your credentials. Your session is saved and you land on your role-specific dashboard.',
    icon: Lock,
    gradient: 'from-violet-500 to-purple-500',
    glow: 'shadow-violet-500/25',
    accent: 'linear-gradient(90deg, #8b5cf6, #a855f7)',
  },
  {
    step: '03',
    title: 'Access Your Dashboard',
    description: 'Each role gets tailored stats, live charts, and quick links to every module in your workspace.',
    icon: LayoutDashboard,
    gradient: 'from-emerald-500 to-teal-400',
    glow: 'shadow-emerald-500/25',
    accent: 'linear-gradient(90deg, #10b981, #2dd4bf)',
  },
  {
    step: '04',
    title: 'Manage Operations',
    description: 'Create, edit, and track servers, maintenance, power, storage, and field work — all in one place.',
    icon: ClipboardCheck,
    gradient: 'from-orange-500 to-amber-400',
    glow: 'shadow-orange-500/25',
    accent: 'linear-gradient(90deg, #f97316, #fbbf24)',
  },
]

const stats = [
  { value: '4', label: 'Role Dashboards' },
  { value: '28+', label: 'Feature Modules' },
  { value: '8', label: 'Chart Types' },
  { value: '100%', label: 'Responsive' },
]

const highlights = [
  { icon: BarChart3, label: 'Live Analytics', desc: 'Operational & field charts', gradient: 'from-blue-500 to-cyan-400' },
  { icon: Zap, label: 'Power & Cooling', desc: 'Environmental monitoring', gradient: 'from-amber-500 to-orange-400' },
  { icon: HardDrive, label: 'Infrastructure', desc: 'Servers, racks & storage', gradient: 'from-violet-500 to-purple-400' },
  { icon: Users, label: 'Multi-Role', desc: '4 distinct access levels', gradient: 'from-emerald-500 to-teal-400' },
]

const features = [
  { icon: Smartphone, title: 'Responsive Design', desc: 'Sidebar + hamburger navigation that works flawlessly on every screen size.', color: 'text-blue-600 bg-blue-50 ring-blue-100' },
  { icon: Database, title: 'Persistent Data', desc: 'All CRUD operations save to localStorage — your data survives refreshes.', color: 'text-violet-600 bg-violet-50 ring-violet-100' },
  { icon: LineChart, title: 'Live Charts', desc: 'Area, bar, pie, radar, and composed charts on manager & technician dashboards.', color: 'text-emerald-600 bg-emerald-50 ring-emerald-100' },
  { icon: ClipboardCheck, title: 'Full CRUD', desc: 'Create, edit, and delete records across servers, maintenance, power, and more.', color: 'text-orange-600 bg-orange-50 ring-orange-100' },
  { icon: KeyRound, title: 'Role Security', desc: 'Protected routes ensure users only access their assigned role workspace.', color: 'text-red-600 bg-red-50 ring-red-100' },
  { icon: Shield, title: 'Quick Demo Access', desc: 'Pre-configured demo accounts for every role — one click from the login page.', color: 'text-cyan-600 bg-cyan-50 ring-cyan-100' },
]

const roleGradients: Record<UserRole, string> = {
  'super-admin': 'linear-gradient(90deg, #9333ea, #a855f7)',
  'data-center-manager': 'linear-gradient(90deg, #2563eb, #06b6d4)',
  'system-administrator': 'linear-gradient(90deg, #059669, #14b8a6)',
  technician: 'linear-gradient(90deg, #ea580c, #fbbf24)',
}

const roleOrder: UserRole[] = ['super-admin', 'data-center-manager', 'system-administrator', 'technician']

export function HomePage() {
  return (
    <div className="min-h-screen min-h-[100dvh] mesh-bg overflow-x-hidden">
      <PublicNavbar />

      {/* ── Hero ── */}
      <section className="relative landing-hero-bg overflow-hidden">
        <div className="absolute top-32 left-1/4 w-72 h-72 bg-primary-400/10 rounded-full blur-3xl animate-float pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-violet-400/10 rounded-full blur-3xl landing-float-delayed pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-20 sm:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 ring-1 ring-primary-200/60 shadow-sm text-xs font-bold uppercase tracking-widest text-primary-600 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Enterprise Data Center Platform
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold text-gray-900 tracking-tight leading-[1.08]">
                Manage Your
                <span className="block bg-gradient-to-r from-primary-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  Data Center
                </span>
                With Confidence
              </h1>

              <p className="mt-5 sm:mt-6 text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                DCMS is a role-based platform for monitoring infrastructure, scheduling maintenance,
                tracking power & cooling, and coordinating field technicians — unified in one system.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
                <BtnLink to="/register" variant="cta" size="xl" className="w-full sm:w-auto">
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </BtnLink>
                <BtnLink to="/login" variant="cta-outline" size="xl" className="w-full sm:w-auto">
                  <LogIn className="w-5 h-5" />
                  Sign In
                </BtnLink>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-gray-500">
                {['No credit card', '4 demo roles', 'Instant access'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="animate-fade-up lg:animate-none" style={{ animationDelay: '0.15s' }}>
              <HeroPreview />
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 landing-stagger">
            {stats.map((s) => (
              <div key={s.label} className="landing-card px-4 sm:px-6 py-4 sm:py-5 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-primary-600 to-violet-600 bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-gray-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Highlights ── */}
      <section className="py-12 sm:py-16 border-y border-gray-200/50 bg-white/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 landing-stagger">
            {highlights.map((item) => (
              <div key={item.label} className="landing-card p-4 sm:p-5 group">
                <div className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br ${item.gradient} shadow-lg mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <p className="font-bold text-gray-900 text-sm sm:text-base">{item.label}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(59,130,246,0.06),transparent_60%)] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            eyebrow="System Flow"
            title="How DCMS Works"
            description="From registration to daily operations — the complete journey through the platform."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 landing-stagger">
            {flowSteps.map((step) => (
              <div
                key={step.step}
                className="relative landing-card landing-card-accent p-5 sm:p-6 group"
                style={{ '--accent-gradient': step.accent } as CSSProperties}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${step.gradient} shadow-lg ${step.glow} group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-3xl font-black text-gray-100 select-none">{step.step}</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Auth flow diagram */}
          <div className="mt-12 sm:mt-16 landing-card p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/25">
                <Server className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg sm:text-xl">Authentication Flow</h3>
                <p className="text-sm text-gray-500">How visitors become authenticated operators</p>
              </div>
            </div>

            <div className="hidden lg:block h-0.5 landing-flow-line rounded-full mb-8 mx-8" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Visitor', desc: 'Browse home & explore roles', path: '/', icon: Users, active: false },
                { label: 'Register', desc: 'Create account + pick role', path: '/register', icon: UserPlus, active: true },
                { label: 'Login', desc: 'Sign in with credentials', path: '/login', icon: LogIn, active: false },
                { label: 'Dashboard', desc: 'Role-based workspace', path: null, icon: LayoutDashboard, active: false },
              ].map((node) => {
                const NodeIcon = node.icon
                return (
                  <div
                    key={node.label}
                    className={`relative rounded-2xl p-5 text-center transition-all duration-300 ${
                      node.active
                        ? 'bg-gradient-to-br from-primary-50 to-violet-50 ring-2 ring-primary-200 shadow-md shadow-primary-500/10'
                        : 'bg-gray-50/80 ring-1 ring-gray-200/80 hover:ring-primary-200 hover:bg-white'
                    }`}
                  >
                    <div className={`inline-flex p-2.5 rounded-xl mb-3 ${node.active ? 'bg-gradient-to-br from-primary-500 to-violet-600 shadow-lg' : 'bg-white ring-1 ring-gray-200'}`}>
                      <NodeIcon className={`w-5 h-5 ${node.active ? 'text-white' : 'text-gray-500'}`} />
                    </div>
                    <p className="font-bold text-gray-900">{node.label}</p>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{node.desc}</p>
                    {node.path && (
                      <Link
                        to={node.path}
                        className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-primary-600 hover:text-primary-700 group"
                      >
                        {node.path}
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Roles ── */}
      <section id="roles" className="py-20 sm:py-28 bg-white/60 border-y border-gray-200/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            eyebrow="Access Levels"
            title="Four Role-Based Workspaces"
            description="Each role unlocks a dedicated sidebar, dashboard, and feature set tailored to their responsibilities."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 landing-stagger">
            {roleOrder.map((roleId) => {
              const config = ROLE_CONFIGS[roleId]
              const Icon = roleIcons[roleId]
              const accent = roleAccentClasses[roleId]
              return (
                <div
                  key={roleId}
                  className="landing-card landing-card-accent p-5 sm:p-6 group"
                  style={{ '--accent-gradient': roleGradients[roleId] } as CSSProperties}
                >
                  <div className="flex items-start gap-4">
                    <div className={`shrink-0 p-3.5 rounded-2xl ${accent.badge} ring-1 ${accent.ring} group-hover:scale-105 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-gray-900 text-lg">{config.label}</h3>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${accent.badge} ring-1 ${accent.ring}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${accent.dot} animate-pulse-soft`} />
                          {config.features.length} modules
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{config.description}</p>
                      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {config.features.slice(0, 4).map((f) => (
                          <li key={f.id} className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50/80 rounded-lg px-2.5 py-1.5 ring-1 ring-gray-100">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span className="truncate font-medium">{f.label}</span>
                          </li>
                        ))}
                      </ul>
                      {config.features.length > 4 && (
                        <p className="text-xs text-gray-400 mt-3 font-medium">+{config.features.length - 4} more features</p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-20 sm:py-28 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_50%,rgba(139,92,246,0.05),transparent_50%)] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            eyebrow="Platform Capabilities"
            title="Everything You Need"
            description="Built for real data center operations with modern UX and persistent local data."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 landing-stagger">
            {features.map((f) => (
              <div key={f.title} className="landing-card p-5 sm:p-6 group">
                <div className={`inline-flex p-2.5 rounded-xl ring-1 mb-4 ${f.color} group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-1.5">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Role icons strip ── */}
      <section className="py-10 sm:py-14 bg-gradient-to-r from-slate-900 via-primary-900 to-violet-900 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {[
              { icon: Shield, label: 'Super Admin', color: 'from-purple-400 to-purple-600' },
              { icon: Activity, label: 'DC Manager', color: 'from-blue-400 to-cyan-400' },
              { icon: Settings, label: 'Sys Admin', color: 'from-emerald-400 to-teal-400' },
              { icon: Wrench, label: 'Technician', color: 'from-orange-400 to-amber-400' },
            ].map((r) => (
              <div key={r.label} className="flex items-center gap-3 text-white/90">
                <div className={`p-2 rounded-xl bg-gradient-to-br ${r.color} shadow-lg`}>
                  <r.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-bold">{r.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-primary-900 to-violet-900 p-8 sm:p-14 text-center shadow-2xl shadow-primary-900/20 ring-1 ring-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(59,130,246,0.3),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(139,92,246,0.25),transparent_55%)]" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-white/5 blur-3xl rounded-full" />

            <div className="relative">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 ring-1 ring-white/20 mb-6 landing-float">
                <Server className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ready to get started?
              </h2>
              <p className="mt-4 text-gray-300 max-w-lg mx-auto text-base sm:text-lg leading-relaxed">
                Create a free account or sign in with demo credentials to explore any role dashboard instantly.
              </p>
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                <BtnLink to="/register" variant="cta-outline" size="xl" className="w-full sm:w-auto !text-primary-700 !shadow-xl">
                  <UserPlus className="w-5 h-5" />
                  Create Account
                </BtnLink>
                <BtnLink to="/login" variant="cta-ghost" size="xl" className="w-full sm:w-auto">
                  <LogIn className="w-5 h-5" />
                  Sign In
                </BtnLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200/60 bg-white/60 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <DeveloperCredit variant="footer" />
        </div>
      </footer>
    </div>
  )
}
