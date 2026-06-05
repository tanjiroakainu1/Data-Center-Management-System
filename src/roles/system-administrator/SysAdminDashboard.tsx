import { Server, HardDrive, Network, Clock } from 'lucide-react'
import { PageHeader, StatCard, StatusBadge, ProgressBar, SectionCard } from '../../components/ui'
import { getServers, getNetworkDevices, getStorageResources } from '../../data/dataStore'

export default function SysAdminDashboard() {
  const servers = getServers()
  const networkDevices = getNetworkDevices()
  const storageResources = getStorageResources()
  const onlineServers = servers.filter((s) => s.status === 'online').length
  const healthyStorage = storageResources.filter((s) => s.status === 'healthy').length

  return (
    <div>
      <PageHeader title="System Administrator Dashboard" description="Manage server, storage, and network infrastructure" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Servers Online" value={`${onlineServers}/${servers.length}`} icon={<Server className="w-5 h-5" />} color="emerald" />
        <StatCard title="Network Devices" value={networkDevices.length} icon={<Network className="w-5 h-5" />} color="blue" />
        <StatCard title="Storage Healthy" value={`${healthyStorage}/${storageResources.length}`} icon={<HardDrive className="w-5 h-5" />} color="green" />
        <StatCard title="System Uptime" value="99.97%" icon={<Clock className="w-5 h-5" />} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <SectionCard title="Server Health" icon={<Server className="w-4 h-4 text-emerald-600" />}>
          <div className="px-4 py-2 divide-y divide-gray-50">
            {servers.map((s) => (
              <div key={s.id} className="py-3">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">{s.name}</span>
                  <StatusBadge status={s.status} />
                </div>
                <ProgressBar value={s.cpu} color="blue" />
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Storage Overview" icon={<HardDrive className="w-4 h-4 text-orange-600" />}>
          <div className="px-4 py-2 divide-y divide-gray-50">
            {storageResources.map((s) => (
              <div key={s.id} className="py-3">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">{s.name}</span>
                  <StatusBadge status={s.status} />
                </div>
                <ProgressBar value={Math.round((s.used / s.capacity) * 100)} color="orange" />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
