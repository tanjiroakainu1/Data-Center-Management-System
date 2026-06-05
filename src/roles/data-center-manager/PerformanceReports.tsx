import { useState } from 'react'
import { Download } from 'lucide-react'
import { PageHeader, Button, ProgressBar, Toast } from '../../components/ui'
import { getServers } from '../../data/dataStore'

export default function PerformanceReports() {
  const servers = getServers()
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)

  const exportReport = () => {
    setToast({ message: 'Performance report exported', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Performance Reports" description="Review server and infrastructure performance" actions={
        <Button onClick={exportReport}><Download className="w-4 h-4" /> Export Report</Button>
      } />

      <div className="space-y-4">
        {servers.map((server) => (
          <div key={server.id} className="panel-card p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-4 min-w-0">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900 truncate">{server.name}</h3>
                <p className="text-sm text-gray-500 truncate">{server.id} · {server.rack}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize shrink-0 ${server.status === 'online' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{server.status}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div><p className="text-xs text-gray-500 mb-1">CPU</p><ProgressBar value={server.cpu} color="blue" /><p className="text-xs mt-1">{server.cpu}%</p></div>
              <div><p className="text-xs text-gray-500 mb-1">Memory</p><ProgressBar value={server.memory} color="green" /><p className="text-xs mt-1">{server.memory}%</p></div>
              <div><p className="text-xs text-gray-500 mb-1">Storage</p><ProgressBar value={server.storage} color="orange" /><p className="text-xs mt-1">{server.storage}%</p></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
