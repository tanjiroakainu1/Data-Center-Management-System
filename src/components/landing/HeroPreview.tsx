import { Activity, BarChart3, Server, Thermometer, Zap } from 'lucide-react'

const miniBars = [68, 82, 45, 91, 73, 88, 56]

export function HeroPreview() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto">
      <div className="absolute -inset-4 bg-gradient-to-br from-primary-500/20 via-emerald-500/15 to-teal-400/20 rounded-[2rem] blur-2xl animate-pulse-soft" />

      <div className="landing-preview relative rounded-3xl overflow-hidden shadow-2xl shadow-primary-900/15 ring-1 ring-white/60">
        <div className="bg-gradient-to-br from-slate-850 via-slate-900 to-primary-900 px-4 py-3 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
            </div>
            <span className="text-[10px] font-mono text-gray-500 ml-2">dcms.local/dashboard</span>
          </div>
          <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
            Live
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-4 bg-gradient-to-b from-slate-900 to-slate-850">
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {[
              { label: 'Servers Online', value: '24/26', icon: Server, color: 'from-emerald-500 to-teal-400' },
              { label: 'Power Load', value: '847 kW', icon: Zap, color: 'from-amber-500 to-orange-400' },
              { label: 'Uptime', value: '99.97%', icon: Activity, color: 'from-emerald-500 to-teal-400' },
              { label: 'DC Temp', value: '21.4°C', icon: Thermometer, color: 'from-teal-500 to-emerald-400' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-3 backdrop-blur-sm">
                <div className={`inline-flex p-1.5 rounded-lg bg-gradient-to-br ${stat.color} mb-2`}>
                  <stat.icon className="w-3.5 h-3.5 text-white" />
                </div>
                <p className="text-lg sm:text-xl font-extrabold text-white tracking-tight">{stat.value}</p>
                <p className="text-[10px] text-gray-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-primary-400" />
                Operational Analytics
              </p>
              <span className="text-[10px] text-gray-500 font-mono">7-day</span>
            </div>
            <div className="flex items-end justify-between gap-1.5 h-20">
              {miniBars.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end gap-1">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-primary-600 to-teal-400 opacity-90 landing-bar-grow"
                    style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-soft" />
            <p className="text-[11px] text-emerald-300 font-medium">All systems operational · 4 roles active</p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 sm:-left-8 landing-float-delayed hidden sm:block">
        <div className="px-4 py-3 rounded-2xl bg-white shadow-xl shadow-gray-900/10 ring-1 ring-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xs font-extrabold">4</div>
          <div>
            <p className="text-xs font-bold text-gray-900">Role Dashboards</p>
            <p className="text-[10px] text-gray-500">Super Admin to Technician</p>
          </div>
        </div>
      </div>

      <div className="absolute -top-3 -right-3 sm:-right-6 landing-float hidden sm:block">
        <div className="px-3 py-2 rounded-xl bg-white/95 backdrop-blur shadow-lg ring-1 ring-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Modules</p>
          <p className="text-lg font-extrabold bg-gradient-to-r from-primary-600 to-emerald-600 bg-clip-text text-transparent">28+</p>
        </div>
      </div>
    </div>
  )
}
