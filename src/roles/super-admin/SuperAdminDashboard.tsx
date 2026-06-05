import { Users, Server, Shield, AlertTriangle } from 'lucide-react'
import { PageHeader, StatCard, StatusBadge, SectionCard } from '../../components/ui'
import { getPublicUsers } from '../../data/userStore'
import { getServers, getAlerts } from '../../data/dataStore'

export default function SuperAdminDashboard() {
  const users = getPublicUsers()
  const servers = getServers()
  const alerts = getAlerts()
  const activeUsers = users.filter((u) => u.status === 'active').length
  const onlineServers = servers.filter((s) => s.status === 'online').length
  const criticalAlerts = alerts.filter((a) => a.severity === 'critical' && !a.acknowledged).length

  return (
    <div>
      <PageHeader title="Super Admin Dashboard" description="Full system overview and administration" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Total Users" value={users.length} subtitle={`${activeUsers} active`} icon={<Users className="w-5 h-5" />} color="purple" />
        <StatCard title="Servers Online" value={`${onlineServers}/${servers.length}`} icon={<Server className="w-5 h-5" />} color="blue" />
        <StatCard title="System Roles" value={4} subtitle="All roles configured" icon={<Shield className="w-5 h-5" />} color="green" />
        <StatCard title="Critical Alerts" value={criticalAlerts} icon={<AlertTriangle className="w-5 h-5" />} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <SectionCard title="Recent Users" icon={<Users className="w-4 h-4 text-purple-600" />}>
          <div className="px-4 py-2 divide-y divide-gray-50">
            {users.slice(0, 5).map((user) => (
              <div key={user.id} className="flex items-center justify-between gap-2 py-3 px-2 -mx-2 rounded-xl hover:bg-gray-50/80 transition-colors min-w-0">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <StatusBadge status={user.status} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="System Alerts" icon={<AlertTriangle className="w-4 h-4 text-red-500" />}>
          <div className="px-4 py-2 divide-y divide-gray-50">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-3 py-3 px-2 -mx-2 rounded-xl hover:bg-gray-50/80 transition-colors">
                <StatusBadge status={alert.severity} />
                <div className="min-w-0">
                  <p className="text-sm text-gray-900 leading-snug">{alert.message}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{alert.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
