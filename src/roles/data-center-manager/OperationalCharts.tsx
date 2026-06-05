import { useMemo } from 'react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Legend, Line,
  Pie, PieChart, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { Activity, AlertTriangle, HardDrive, Server, Thermometer, Zap } from 'lucide-react'
import {
  getServers, getRacks, getAlerts, getMaintenanceTasks,
  getPowerMetrics, getEnvironmentalMetrics, getEnvironmentalZones, getOperationalReports,
} from '../../data/dataStore'

const GRADIENTS = {
  power: { id: 'gradPower', from: '#059669', to: '#14b8a6' },
  cooling: { id: 'gradCooling', from: '#10b981', to: '#14b8a6' },
  incidents: { id: 'gradIncidents', from: '#f97316', to: '#ef4444' },
  rack: { id: 'gradRack', from: '#8b5cf6', to: '#a855f7' },
}

const PIE_COLORS = ['#10b981', '#f59e0b', '#ef4444']

function ChartCard({
  title, subtitle, icon, children, className = '',
}: {
  title: string
  subtitle?: string
  icon: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`panel-card p-4 sm:p-5 overflow-hidden ${className}`}>
      <div className="mb-3 sm:mb-4">
        <h3 className="font-bold text-gray-900 text-sm sm:text-base flex items-center gap-2">
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-white shadow-sm ring-1 ring-gray-100 shrink-0">{icon}</span>
          {title}
        </h3>
        {subtitle && <p className="text-xs text-gray-500 mt-1 ml-10">{subtitle}</p>}
      </div>
      <div className="h-[220px] sm:h-[260px] lg:h-[280px] -mx-1">{children}</div>
    </div>
  )
}

const tooltipStyle = {
  contentStyle: {
    borderRadius: '12px',
    border: '1px solid rgba(229,231,235,0.8)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    fontSize: '12px',
    fontWeight: 600,
  },
}

export function OperationalCharts() {
  const chartData = useMemo(() => {
    const servers = getServers()
    const racks = getRacks()
    const alerts = getAlerts()
    const tasks = getMaintenanceTasks()
    const power = getPowerMetrics()
    const env = getEnvironmentalMetrics()
    const zones = getEnvironmentalZones()
    const reports = getOperationalReports()

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const weeklyOps = days.map((day, i) => ({
      day,
      power: Math.round(power.totalConsumption * (0.88 + i * 0.018 + (i % 3) * 0.012)),
      cooling: Math.round(power.coolingLoad * (0.9 + i * 0.015)),
      incidents: Math.max(0, alerts.length - i + (i % 2)),
      uptime: Math.round((99.5 + i * 0.06 + (servers.filter((s) => s.status === 'online').length / Math.max(servers.length, 1)) * 0.4) * 100) / 100,
    }))

    const rackUtil = racks.map((r) => ({
      name: r.name.replace('Rack ', ''),
      used: r.occupied,
      free: r.capacity - r.occupied,
      pct: Math.round((r.occupied / r.capacity) * 100),
    }))

    const serverStatus = [
      { name: 'Online', value: servers.filter((s) => s.status === 'online').length },
      { name: 'Maintenance', value: servers.filter((s) => s.status === 'maintenance').length },
      { name: 'Offline', value: servers.filter((s) => s.status === 'offline').length },
    ].filter((s) => s.value > 0)

    const maintenanceByPriority = [
      { priority: 'Critical', count: tasks.filter((t) => t.priority === 'critical').length },
      { priority: 'High', count: tasks.filter((t) => t.priority === 'high').length },
      { priority: 'Medium', count: tasks.filter((t) => t.priority === 'medium').length },
      { priority: 'Low', count: tasks.filter((t) => t.priority === 'low').length },
    ]

    const alertSeverity = [
      { name: 'Critical', value: alerts.filter((a) => a.severity === 'critical').length },
      { name: 'Warning', value: alerts.filter((a) => a.severity === 'warning').length },
      { name: 'Info', value: alerts.filter((a) => a.severity === 'info').length },
    ].filter((a) => a.value > 0)

    const envRadar = zones.map((z) => ({
      zone: z.name.replace('Hall ', 'H').replace('Server Room', 'SR'),
      temperature: z.temperature,
      humidity: z.humidity,
      fullMark: 30,
    }))

    const resourceMix = [
      { label: 'Power kW', value: power.totalConsumption, fill: '#059669' },
      { label: 'Cooling kW', value: power.coolingLoad, fill: '#10b981' },
      { label: 'UPS Headroom', value: Math.max(0, power.upsCapacity - power.totalConsumption), fill: '#8b5cf6' },
    ]

    return {
      weeklyOps,
      rackUtil,
      serverStatus,
      maintenanceByPriority,
      alertSeverity,
      envRadar,
      resourceMix,
      stats: {
        reports: reports.length,
        onlinePct: servers.length ? Math.round((servers.filter((s) => s.status === 'online').length / servers.length) * 100) : 0,
        rackPct: racks.length ? Math.round(racks.reduce((a, r) => a + r.occupied, 0) / racks.reduce((a, r) => a + r.capacity, 0) * 100) : 0,
        pue: power.pue,
        temp: env.temperature,
      },
    }
  }, [])

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        <span className="text-xs font-bold uppercase tracking-widest text-primary-600 px-2">Live Analytics</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6">
        {[
          { label: 'Fleet Online', value: `${chartData.stats.onlinePct}%`, color: 'from-emerald-500 to-teal-400' },
          { label: 'Rack Fill', value: `${chartData.stats.rackPct}%`, color: 'from-violet-500 to-purple-400' },
          { label: 'PUE Rating', value: chartData.stats.pue, color: 'from-emerald-500 to-teal-400' },
          { label: 'Avg Temp', value: `${chartData.stats.temp}°C`, color: 'from-orange-500 to-amber-400' },
        ].map((kpi) => (
          <div key={kpi.label} className="panel-card px-3 py-3 sm:px-4 sm:py-3.5 text-center">
            <p className={`text-lg sm:text-xl font-extrabold bg-gradient-to-r ${kpi.color} bg-clip-text text-transparent`}>{kpi.value}</p>
            <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide mt-0.5">{kpi.label}</p>
          </div>
        ))}
      </div>

      <svg width="0" height="0" aria-hidden="true">
        <defs>
          {Object.values(GRADIENTS).map((g) => (
            <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={g.from} stopOpacity={0.55} />
              <stop offset="100%" stopColor={g.to} stopOpacity={0.05} />
            </linearGradient>
          ))}
        </defs>
      </svg>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
        {/* Weekly operations area chart */}
        <ChartCard
          title="7-Day Operations Pulse"
          subtitle="Power, cooling & incident trend"
          icon={<Activity className="w-4 h-4 text-primary-600" />}
          className="lg:col-span-2"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData.weeklyOps} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Area type="monotone" dataKey="power" name="Power (kW)" stroke="#059669" strokeWidth={2.5} fill={`url(#${GRADIENTS.power.id})`} />
              <Area type="monotone" dataKey="cooling" name="Cooling (kW)" stroke="#10b981" strokeWidth={2.5} fill={`url(#${GRADIENTS.cooling.id})`} />
              <Line type="monotone" dataKey="incidents" name="Incidents" stroke="#ef4444" strokeWidth={2} dot={{ r: 4, fill: '#ef4444' }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Rack utilization */}
        <ChartCard
          title="Rack Utilization"
          subtitle="Occupied vs available capacity (U)"
          icon={<HardDrive className="w-4 h-4 text-purple-600" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData.rackUtil} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" width={48} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} formatter={(v) => [`${v ?? 0}U`, 'Capacity']} />
              <Bar dataKey="used" name="used" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} barSize={14} />
              <Bar dataKey="free" name="free" stackId="a" fill="#e2e8f0" radius={[0, 6, 6, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Server status donut */}
        <ChartCard
          title="Server Fleet Status"
          subtitle="Live distribution across the fleet"
          icon={<Server className="w-4 h-4 text-emerald-600" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData.serverStatus}
                cx="50%"
                cy="50%"
                innerRadius="52%"
                outerRadius="78%"
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {chartData.serverStatus.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip {...tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Maintenance priority bars */}
        <ChartCard
          title="Maintenance Queue"
          subtitle="Open tasks by priority level"
          icon={<AlertTriangle className="w-4 h-4 text-orange-600" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData.maintenanceByPriority} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="priority" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="count" name="Tasks" radius={[8, 8, 0, 0]} barSize={36}>
                {chartData.maintenanceByPriority.map((entry, i) => (
                  <Cell
                    key={entry.priority}
                    fill={['#ef4444', '#f97316', '#f59e0b', '#94a3b8'][i]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Environmental radar */}
        <ChartCard
          title="Environmental Radar"
          subtitle="Temperature by zone (°C)"
          icon={<Thermometer className="w-4 h-4 text-cyan-600" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData.envRadar} cx="50%" cy="50%" outerRadius="72%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="zone" tick={{ fontSize: 10, fill: '#64748b' }} />
              <PolarRadiusAxis angle={30} domain={[18, 26]} tick={{ fontSize: 9, fill: '#94a3b8' }} />
              <Radar name="Temperature" dataKey="temperature" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.35} strokeWidth={2} />
              <Tooltip {...tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Power resource mix + uptime line - full width */}
        <ChartCard
          title="Power & Uptime Trend"
          subtitle="Resource allocation + SLA uptime %"
          icon={<Zap className="w-4 h-4 text-amber-600" />}
          className="lg:col-span-2"
        >
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData.weeklyOps} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" domain={[99, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar yAxisId="left" dataKey="power" name="Power (kW)" fill="url(#gradPower)" radius={[6, 6, 0, 0]} barSize={20} opacity={0.85} />
              <Line yAxisId="right" type="monotone" dataKey="uptime" name="Uptime %" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 5, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff' }} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Alert severity pie */}
        <ChartCard
          title="Alert Severity Mix"
          subtitle="Active & recent alert breakdown"
          icon={<AlertTriangle className="w-4 h-4 text-red-500" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData.alertSeverity.length ? chartData.alertSeverity : [{ name: 'None', value: 1 }]}
                cx="50%"
                cy="50%"
                outerRadius="78%"
                dataKey="value"
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                labelLine={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                stroke="white"
                strokeWidth={2}
              >
                {(chartData.alertSeverity.length ? chartData.alertSeverity : [{ name: 'None', value: 1 }]).map((_, i) => (
                  <Cell key={i} fill={['#ef4444', '#f59e0b', '#10b981', '#e2e8f0'][i]} />
                ))}
              </Pie>
              <Tooltip {...tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Resource capacity bars */}
        <ChartCard
          title="Power Resource Mix"
          subtitle="Consumption vs cooling vs UPS headroom"
          icon={<Zap className="w-4 h-4 text-primary-600" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData.resourceMix} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} formatter={(v) => [`${v ?? 0} kW`, 'Capacity']} />
              <Bar dataKey="value" name="kW" radius={[10, 10, 0, 0]} barSize={48}>
                {chartData.resourceMix.map((entry) => (
                  <Cell key={entry.label} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}
