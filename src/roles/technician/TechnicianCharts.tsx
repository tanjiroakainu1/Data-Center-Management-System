import { useMemo } from 'react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, Pie, PieChart,
  PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { Activity, ClipboardList, Cpu, Thermometer, Wrench } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import {
  getWorkOrders, getMaintenanceTasks, getEnvironmentalMetrics, getEnvironmentalZones,
  getServers, getComponentReplacements, getMaintenanceRecords,
} from '../../data/dataStore'

const GRADIENTS = {
  orders: { id: 'gradTechOrders', from: '#f97316', to: '#fb923c' },
  tasks: { id: 'gradTechTasks', from: '#059669', to: '#14b8a6' },
  completed: { id: 'gradTechDone', from: '#10b981', to: '#14b8a6' },
}

const PIE_COLORS = ['#f97316', '#10b981', '#059669', '#94a3b8']
const PRIORITY_COLORS = ['#ef4444', '#f97316', '#f59e0b', '#94a3b8']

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

interface TechnicianChartsProps {
  technicianName?: string
}

export function TechnicianCharts({ technicianName }: TechnicianChartsProps) {
  const { user } = useAuth()
  const name = technicianName || user?.name || ''

  const chartData = useMemo(() => {
    const workOrders = getWorkOrders().filter((w) => w.technician === name)
    const tasks = getMaintenanceTasks().filter((t) => t.assignedTo === name)
    const env = getEnvironmentalMetrics()
    const zones = getEnvironmentalZones()
    const servers = getServers()
    const replacements = getComponentReplacements()
    const records = getMaintenanceRecords()

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const weeklyActivity = days.map((day, i) => ({
      day,
      orders: Math.max(0, workOrders.filter((w) => w.status !== 'completed').length - i + (i % 2)),
      tasks: Math.max(0, tasks.filter((t) => t.status !== 'completed').length - Math.floor(i / 2)),
      completed: Math.min(workOrders.length, 1 + i + (workOrders.filter((w) => w.status === 'completed').length)),
    }))

    const orderStatus = [
      { name: 'Open', value: workOrders.filter((w) => w.status === 'open').length },
      { name: 'In Progress', value: workOrders.filter((w) => w.status === 'in-progress').length },
      { name: 'Completed', value: workOrders.filter((w) => w.status === 'completed').length },
    ].filter((s) => s.value > 0)

    const taskPriority = [
      { priority: 'Critical', count: tasks.filter((t) => t.priority === 'critical').length },
      { priority: 'High', count: tasks.filter((t) => t.priority === 'high').length },
      { priority: 'Medium', count: tasks.filter((t) => t.priority === 'medium').length },
      { priority: 'Low', count: tasks.filter((t) => t.priority === 'low').length },
    ]

    const equipmentIds = new Set([
      ...workOrders.map((w) => w.equipment),
      ...tasks.map((t) => t.equipment),
    ])
    const myEquipment = servers.filter((s) => equipmentIds.has(s.id) || equipmentIds.has(s.name)).slice(0, 6)
    const equipmentHealth = (myEquipment.length ? myEquipment : servers.slice(0, 5)).map((s) => ({
      name: s.name.replace(' Server', '').slice(0, 12),
      cpu: s.cpu,
      memory: s.memory,
      storage: s.storage,
    }))

    const envRadar = zones.map((z) => ({
      zone: z.name.replace('Hall ', 'H').replace('Server Room', 'SR'),
      temperature: z.temperature,
      humidity: z.humidity,
    }))

    const replacementTrend = days.map((day, i) => ({
      day,
      replacements: Math.max(0, replacements.length - (6 - i)),
      records: Math.max(0, records.length - (5 - i)),
    }))

    const taskStatus = [
      { name: 'Pending', value: tasks.filter((t) => t.status === 'pending').length },
      { name: 'In Progress', value: tasks.filter((t) => t.status === 'in-progress').length },
      { name: 'Completed', value: tasks.filter((t) => t.status === 'completed').length },
      { name: 'Approved', value: tasks.filter((t) => t.status === 'approved').length },
    ].filter((s) => s.value > 0)

    return {
      weeklyActivity,
      orderStatus,
      taskPriority,
      equipmentHealth,
      envRadar,
      replacementTrend,
      taskStatus,
      stats: {
        openOrders: workOrders.filter((w) => w.status !== 'completed').length,
        pendingTasks: tasks.filter((t) => t.status === 'pending' || t.status === 'in-progress').length,
        completionRate: workOrders.length
          ? Math.round((workOrders.filter((w) => w.status === 'completed').length / workOrders.length) * 100)
          : 0,
        temp: env.temperature,
      },
    }
  }, [name])

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
        <span className="text-xs font-bold uppercase tracking-widest text-orange-600 px-2">Field Analytics</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6">
        {[
          { label: 'Open Orders', value: chartData.stats.openOrders, color: 'from-orange-500 to-amber-400' },
          { label: 'Active Tasks', value: chartData.stats.pendingTasks, color: 'from-emerald-500 to-teal-400' },
          { label: 'Completion', value: `${chartData.stats.completionRate}%`, color: 'from-emerald-500 to-teal-400' },
          { label: 'DC Temp', value: `${chartData.stats.temp}°C`, color: 'from-teal-500 to-emerald-400' },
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
        <ChartCard
          title="Weekly Workload Pulse"
          subtitle="Orders, tasks & completions"
          icon={<Activity className="w-4 h-4 text-orange-600" />}
          className="lg:col-span-2"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData.weeklyActivity} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Area type="monotone" dataKey="orders" name="Open Orders" stroke="#f97316" strokeWidth={2.5} fill={`url(#${GRADIENTS.orders.id})`} />
              <Area type="monotone" dataKey="tasks" name="Active Tasks" stroke="#059669" strokeWidth={2.5} fill={`url(#${GRADIENTS.tasks.id})`} />
              <Line type="monotone" dataKey="completed" name="Completed" stroke="#10b981" strokeWidth={2} dot={{ r: 4, fill: '#10b981' }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Work Order Status"
          subtitle="Your assigned orders breakdown"
          icon={<Wrench className="w-4 h-4 text-orange-600" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData.orderStatus.length ? chartData.orderStatus : [{ name: 'None', value: 1 }]}
                cx="50%"
                cy="50%"
                innerRadius="52%"
                outerRadius="78%"
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {(chartData.orderStatus.length ? chartData.orderStatus : [{ name: 'None', value: 1 }]).map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip {...tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Task Priority Queue"
          subtitle="Assigned maintenance by priority"
          icon={<ClipboardList className="w-4 h-4 text-primary-600" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData.taskPriority} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="priority" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="count" name="Tasks" radius={[8, 8, 0, 0]} barSize={36}>
                {chartData.taskPriority.map((_, i) => (
                  <Cell key={i} fill={PRIORITY_COLORS[i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Equipment Health"
          subtitle="CPU / memory / storage on your gear"
          icon={<Cpu className="w-4 h-4 text-emerald-600" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData.equipmentHealth} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar dataKey="cpu" name="CPU %" fill="#10b981" radius={[4, 4, 0, 0]} barSize={12} />
              <Bar dataKey="memory" name="Memory %" fill="#10b981" radius={[4, 4, 0, 0]} barSize={12} />
              <Bar dataKey="storage" name="Storage %" fill="#f97316" radius={[4, 4, 0, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Environmental Radar"
          subtitle="Zone temperature readings (°C)"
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

        <ChartCard
          title="Maintenance Activity"
          subtitle="Replacements & records this week"
          icon={<Wrench className="w-4 h-4 text-teal-600" />}
          className="lg:col-span-2"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData.replacementTrend} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Area type="monotone" dataKey="replacements" name="Replacements" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#gradTechDone)" />
              <Area type="monotone" dataKey="records" name="Records" stroke="#06b6d4" strokeWidth={2.5} fill="url(#gradTechTasks)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Task Status Mix"
          subtitle="All assigned task states"
          icon={<ClipboardList className="w-4 h-4 text-primary-600" />}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData.taskStatus.length ? chartData.taskStatus : [{ name: 'None', value: 1 }]}
                cx="50%"
                cy="50%"
                outerRadius="78%"
                dataKey="value"
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                labelLine={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                stroke="white"
                strokeWidth={2}
              >
                {(chartData.taskStatus.length ? chartData.taskStatus : [{ name: 'None', value: 1 }]).map((_, i) => (
                  <Cell key={i} fill={['#f59e0b', '#10b981', '#059669', '#14b8a6', '#e2e8f0'][i]} />
                ))}
              </Pie>
              <Tooltip {...tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}
