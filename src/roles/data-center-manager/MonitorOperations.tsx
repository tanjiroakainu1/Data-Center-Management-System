import { useState } from 'react'
import { CheckCircle, XCircle } from 'lucide-react'
import { PageHeader, DataTable, StatusBadge, Button, Toast } from '../../components/ui'
import { getAlerts, updateAlert, setAlerts } from '../../data/dataStore'
import type { Alert } from '../../types'

export default function MonitorOperations() {
  const [alerts, setAlertsState] = useState(getAlerts)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)

  const refresh = () => setAlertsState(getAlerts())

  const acknowledge = (id: string) => {
    updateAlert(id, { acknowledged: true })
    refresh()
    setToast({ message: 'Alert acknowledged', type: 'success' })
  }

  const dismiss = (id: string) => {
    setAlerts(getAlerts().filter((a) => a.id !== id))
    refresh()
    setToast({ message: 'Alert dismissed', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Monitor Operations" description="Real-time data center operations monitoring" />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Alerts', value: alerts.length, color: 'text-gray-900' },
          { label: 'Critical', value: alerts.filter((a) => a.severity === 'critical').length, color: 'text-red-600' },
          { label: 'Warnings', value: alerts.filter((a) => a.severity === 'warning').length, color: 'text-yellow-600' },
          { label: 'Unacknowledged', value: alerts.filter((a) => !a.acknowledged).length, color: 'text-orange-600' },
        ].map((stat) => (
          <div key={stat.label} className="panel-card p-4 text-center">
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <DataTable
        data={alerts}
        keyField="id"
        columns={[
          { key: 'type', label: 'Type' },
          { key: 'message', label: 'Message' },
          { key: 'severity', label: 'Severity', render: (a) => <StatusBadge status={a.severity} /> },
          { key: 'timestamp', label: 'Time' },
          { key: 'acknowledged', label: 'Status', render: (a) => a.acknowledged ? <span className="text-green-600 text-xs">Acknowledged</span> : <span className="text-orange-600 text-xs">Pending</span> },
        ]}
        actions={(a: Alert) => (
          <div className="flex gap-1 justify-end">
            {!a.acknowledged && <Button variant="ghost" size="sm" onClick={() => acknowledge(a.id)}><CheckCircle className="w-3.5 h-3.5 text-green-500" /></Button>}
            <Button variant="ghost" size="sm" onClick={() => dismiss(a.id)}><XCircle className="w-3.5 h-3.5 text-red-500" /></Button>
          </div>
        )}
      />
    </div>
  )
}
