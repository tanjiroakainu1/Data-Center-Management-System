import { useState } from 'react'
import { Database, Play } from 'lucide-react'
import { PageHeader, Button, DataTable, StatusBadge, Toast } from '../../components/ui'
import { getBackupJobs, updateBackupJob } from '../../data/dataStore'

export default function BackupRecovery() {
  const [jobs, setJobsState] = useState(getBackupJobs)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null)
  const [running, setRunning] = useState<string | null>(null)

  const refresh = () => setJobsState(getBackupJobs())

  const runBackup = (id: string) => {
    setRunning(id)
    setTimeout(() => {
      updateBackupJob(id, { status: 'completed', lastRun: new Date().toLocaleString(), size: '45.5 GB' })
      refresh()
      setRunning(null)
      setToast({ message: 'Backup job completed successfully', type: 'success' })
    }, 2000)
  }

  const initiateRecovery = (id: string) => {
    setToast({ message: `Recovery initiated for ${id}`, type: 'info' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Backup & Recovery" description="Handle backup and recovery tasks" />

      <DataTable
        data={jobs}
        keyField="id"
        columns={[
          { key: 'name', label: 'Backup Job' },
          { key: 'schedule', label: 'Schedule' },
          { key: 'lastRun', label: 'Last Run' },
          { key: 'size', label: 'Size' },
          { key: 'status', label: 'Status', render: (j) => <StatusBadge status={j.status} /> },
        ]}
        actions={(j) => (
          <div className="flex gap-1 justify-end">
            <Button variant="ghost" size="sm" onClick={() => runBackup(j.id)} disabled={running === j.id}>
              <Play className="w-3.5 h-3.5" /> {running === j.id ? 'Running...' : 'Run Now'}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => initiateRecovery(j.id)}>
              <Database className="w-3.5 h-3.5" /> Recover
            </Button>
          </div>
        )}
      />
    </div>
  )
}
