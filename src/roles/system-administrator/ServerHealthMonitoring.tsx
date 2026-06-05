import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { PageHeader, StatusBadge, ProgressBar, Button, Toast } from '../../components/ui'
import { getServers, refreshServerMetrics } from '../../data/dataStore'

export default function ServerHealthMonitoring() {
  const [servers, setServersState] = useState(getServers)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const refresh = () => setServersState(getServers())

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => {
      refreshServerMetrics()
      refresh()
      setRefreshing(false)
      setToast({ message: 'Health metrics refreshed', type: 'success' })
    }, 1000)
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Server Health Monitoring" description="Monitor real-time server health metrics" actions={
        <Button onClick={handleRefresh} disabled={refreshing}><RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh</Button>
      } />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {servers.map((server) => (
          <div key={server.id} className="panel-card p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-4 min-w-0">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900 truncate">{server.name}</h3>
                <p className="text-sm text-gray-500 truncate">{server.id}</p>
              </div>
              <StatusBadge status={server.status} />
            </div>
            <div className="space-y-3">
              <div><div className="flex justify-between text-xs mb-1"><span>CPU</span><span>{server.cpu}%</span></div><ProgressBar value={server.cpu} color="blue" /></div>
              <div><div className="flex justify-between text-xs mb-1"><span>Memory</span><span>{server.memory}%</span></div><ProgressBar value={server.memory} color="green" /></div>
              <div><div className="flex justify-between text-xs mb-1"><span>Storage</span><span>{server.storage}%</span></div><ProgressBar value={server.storage} color="orange" /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
