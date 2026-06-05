import { useState } from 'react'
import { Save } from 'lucide-react'
import { PageHeader, Button, Input, Select, Toast } from '../../components/ui'
import { getDCSettings, saveDCSettings } from '../../data/dataStore'
import type { DCSettings } from '../../types'

export default function DataCenterSettings() {
  const [settings, setSettings] = useState<DCSettings>(getDCSettings)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)

  const handleSave = () => {
    saveDCSettings(settings)
    setToast({ message: 'Data center settings saved successfully', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Data Center Settings" description="Configure data center settings" actions={
        <Button onClick={handleSave}><Save className="w-4 h-4" /> Save Settings</Button>
      } />

      <div className="panel-card p-4 sm:p-6 w-full max-w-2xl space-y-4">
        <Input label="Data Center Name" value={settings.dcName} onChange={(e) => setSettings({ ...settings, dcName: e.target.value })} />
        <Input label="Location" value={settings.location} onChange={(e) => setSettings({ ...settings, location: e.target.value })} />
        <Select label="Timezone" value={settings.timezone} onChange={(e) => setSettings({ ...settings, timezone: e.target.value })} options={[
          { value: 'UTC+8', label: 'UTC+8 (Asia/Manila)' },
          { value: 'UTC+0', label: 'UTC+0 (London)' },
          { value: 'UTC-5', label: 'UTC-5 (New York)' },
        ]} />
        <Input label="Alert Threshold (%)" type="number" value={settings.alertThreshold} onChange={(e) => setSettings({ ...settings, alertThreshold: e.target.value })} />
        <Select label="Backup Schedule" value={settings.backupSchedule} onChange={(e) => setSettings({ ...settings, backupSchedule: e.target.value })} options={[
          { value: 'hourly', label: 'Hourly' },
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
        ]} />
        <Input label="Maintenance Window" value={settings.maintenanceWindow} onChange={(e) => setSettings({ ...settings, maintenanceWindow: e.target.value })} />
        <Input label="Max Rack Capacity (U)" type="number" value={settings.maxRackCapacity} onChange={(e) => setSettings({ ...settings, maxRackCapacity: e.target.value })} />
      </div>
    </div>
  )
}
