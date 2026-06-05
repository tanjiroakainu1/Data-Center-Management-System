import { Activity, Server, Zap, AlertTriangle } from 'lucide-react'
import { PageHeader, StatCard, StatusBadge, SectionCard } from '../../components/ui'
import { getServers, getAlerts, getPowerMetrics, getEnvironmentalMetrics } from '../../data/dataStore'

export default function DCMManagerDashboard() {
  const servers = getServers()
  const alerts = getAlerts()
  const powerMetrics = getPowerMetrics()
  const environmentalMetrics = getEnvironmentalMetrics()
  const onlineServers = servers.filter((s) => s.status === 'online').length
  const activeAlerts = alerts.filter((a) => !a.acknowledged).length

  return (
    <div>
      <PageHeader title="Data Center Manager Dashboard" description="Monitor overall data center operations" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Servers Online" value={`${onlineServers}/${servers.length}`} icon={<Server className="w-5 h-5" />} color="blue" />
        <StatCard title="Power Usage" value={`${powerMetrics.totalConsumption} kW`} subtitle={`PUE: ${powerMetrics.pue}`} icon={<Zap className="w-5 h-5" />} color="orange" />
        <StatCard title="Temperature" value={`${environmentalMetrics.temperature}°C`} subtitle={`Humidity: ${environmentalMetrics.humidity}%`} icon={<Activity className="w-5 h-5" />} color="green" />
        <StatCard title="Active Alerts" value={activeAlerts} icon={<AlertTriangle className="w-5 h-5" />} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <SectionCard title="Server Status Overview" icon={<Server className="w-4 h-4 text-primary-600" />}>
          <div className="px-4 py-2 divide-y divide-gray-50">
            {servers.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-2 py-3 px-2 -mx-2 rounded-xl hover:bg-gray-50/80 transition-colors min-w-0">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900">{s.name}</p>
                  <p className="text-xs text-gray-500">{s.rack}</p>
                </div>
                <StatusBadge status={s.status} />
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Recent Alerts" icon={<AlertTriangle className="w-4 h-4 text-red-500" />}>
          <div className="px-4 py-2 divide-y divide-gray-50">
            {alerts.map((a) => (
              <div key={a.id} className="flex items-start gap-3 py-3">
                <StatusBadge status={a.severity} />
                <div className="min-w-0">
                  <p className="text-sm text-gray-900 leading-snug">{a.message}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{a.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
