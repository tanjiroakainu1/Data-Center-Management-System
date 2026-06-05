import { useState } from 'react'
import { CheckCircle, XCircle } from 'lucide-react'
import { PageHeader, DataTable, StatusBadge, Button, Toast } from '../../components/ui'
import { getMaintenanceTasks, updateMaintenanceTask, setMaintenanceTasks } from '../../data/dataStore'

export default function ApproveMaintenance() {
  const [tasks, setTasksState] = useState(getMaintenanceTasks)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)

  const refresh = () => setTasksState(getMaintenanceTasks())

  const approve = (id: string) => {
    updateMaintenanceTask(id, { status: 'approved' })
    refresh()
    setToast({ message: 'Maintenance activity approved', type: 'success' })
  }

  const reject = (id: string) => {
    setMaintenanceTasks(getMaintenanceTasks().filter((t) => t.id !== id))
    refresh()
    setToast({ message: 'Maintenance request rejected', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Approve Maintenance" description="Review and approve maintenance activities" />

      <DataTable
        data={tasks}
        keyField="id"
        columns={[
          { key: 'title', label: 'Task' },
          { key: 'equipment', label: 'Equipment' },
          { key: 'assignedTo', label: 'Assigned To' },
          { key: 'priority', label: 'Priority', render: (t) => <StatusBadge status={t.priority} /> },
          { key: 'scheduledDate', label: 'Scheduled' },
          { key: 'status', label: 'Status', render: (t) => <StatusBadge status={t.status} /> },
        ]}
        actions={(t) => (
          t.status === 'pending' ? (
            <div className="flex gap-1 justify-end">
              <Button variant="ghost" size="sm" onClick={() => approve(t.id)}><CheckCircle className="w-3.5 h-3.5 text-green-500" /> Approve</Button>
              <Button variant="ghost" size="sm" onClick={() => reject(t.id)}><XCircle className="w-3.5 h-3.5 text-red-500" /> Reject</Button>
            </div>
          ) : null
        )}
      />
    </div>
  )
}
