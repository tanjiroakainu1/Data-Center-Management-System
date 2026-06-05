import { useState } from 'react'
import { Save } from 'lucide-react'
import { PageHeader, Button, Input, ProgressBar, Toast } from '../../components/ui'
import { getServers, setServers } from '../../data/dataStore'

export default function ResourceAllocation() {
  const [allocations, setAllocations] = useState(getServers)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)

  const updateAllocation = (id: string, field: 'cpu' | 'memory' | 'storage', value: number) => {
    setAllocations(allocations.map((a) => a.id === id ? { ...a, [field]: value } : a))
  }

  const handleSave = () => {
    setServers(allocations)
    setToast({ message: 'Resource allocations saved', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Resource Allocation" description="Manage resource allocation across servers" actions={
        <Button onClick={handleSave}><Save className="w-4 h-4" /> Save Allocations</Button>
      } />

      <div className="space-y-4">
        {allocations.map((server) => (
          <div key={server.id} className="panel-card p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-4 min-w-0">
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900 truncate">{server.name}</h3>
                <p className="text-sm text-gray-500 truncate">{server.id} · {server.rack}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">CPU Allocation (%)</label>
                <Input type="number" min={0} max={100} value={server.cpu} onChange={(e) => updateAllocation(server.id, 'cpu', Number(e.target.value))} />
                <ProgressBar value={server.cpu} color="blue" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Memory Allocation (%)</label>
                <Input type="number" min={0} max={100} value={server.memory} onChange={(e) => updateAllocation(server.id, 'memory', Number(e.target.value))} />
                <ProgressBar value={server.memory} color="green" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Storage Allocation (%)</label>
                <Input type="number" min={0} max={100} value={server.storage} onChange={(e) => updateAllocation(server.id, 'storage', Number(e.target.value))} />
                <ProgressBar value={server.storage} color="orange" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
