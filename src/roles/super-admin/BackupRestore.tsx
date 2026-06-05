import { useState } from 'react'
import { Database, Upload, Download, RefreshCw } from 'lucide-react'
import { PageHeader, Button, Toast, DataTable, StatusBadge } from '../../components/ui'
import { getBackups, addBackup, getDCSettings } from '../../data/dataStore'

export default function BackupRestore() {
  const [backups, setBackups] = useState(getBackups)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null)
  const [backing, setBacking] = useState(false)
  const dcSettings = getDCSettings()
  const latestBackup = backups[0]

  const refresh = () => setBackups(getBackups())

  const handleBackup = () => {
    setBacking(true)
    setTimeout(() => {
      addBackup({ type: 'Full Backup', date: new Date().toLocaleString(), size: '45.5 GB', status: 'completed' })
      refresh()
      setBacking(false)
      setToast({ message: 'Backup completed successfully', type: 'success' })
    }, 2000)
  }

  const handleRestore = (id: string) => {
    setToast({ message: `Restore initiated from backup ${id}`, type: 'info' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Backup & Restore" description="Backup and restore system data" actions={
        <div className="flex gap-2">
          <Button onClick={handleBackup} disabled={backing}>
            <Database className="w-4 h-4" /> {backing ? 'Backing up...' : 'Run Backup Now'}
          </Button>
          <Button variant="secondary"><Upload className="w-4 h-4" /> Upload Backup</Button>
        </div>
      } />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="panel-card p-5 sm:p-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 ring-1 ring-emerald-200/50 flex items-center justify-center mx-auto mb-3">
            <Database className="w-7 h-7 text-primary-600" />
          </div>
          <p className="text-2xl font-extrabold text-gray-900 tracking-tight">{latestBackup?.size || '—'}</p>
          <p className="text-sm text-gray-500 font-medium mt-1">Latest Backup Size</p>
        </div>
        <div className="panel-card p-5 sm:p-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 ring-1 ring-emerald-200/50 flex items-center justify-center mx-auto mb-3">
            <RefreshCw className="w-7 h-7 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-gray-900 tracking-tight capitalize">{dcSettings.backupSchedule}</p>
          <p className="text-sm text-gray-500 font-medium mt-1">Backup Schedule</p>
        </div>
        <div className="panel-card p-5 sm:p-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-100 ring-1 ring-emerald-200/50 flex items-center justify-center mx-auto mb-3">
            <Download className="w-7 h-7 text-primary-600" />
          </div>
          <p className="text-2xl font-extrabold text-gray-900 tracking-tight">{backups.length}</p>
          <p className="text-sm text-gray-500 font-medium mt-1">Total Backups</p>
        </div>
      </div>

      <DataTable
        data={backups}
        keyField="id"
        columns={[
          { key: 'id', label: 'Backup ID' },
          { key: 'type', label: 'Type' },
          { key: 'date', label: 'Date' },
          { key: 'size', label: 'Size' },
          { key: 'status', label: 'Status', render: (b) => <StatusBadge status={b.status} /> },
        ]}
        actions={(b) => (
          <div className="flex gap-1 justify-end">
            <Button variant="ghost" size="sm" onClick={() => handleRestore(b.id)}><RefreshCw className="w-3.5 h-3.5" /> Restore</Button>
            <Button variant="ghost" size="sm"><Download className="w-3.5 h-3.5" /></Button>
          </div>
        )}
      />
    </div>
  )
}
