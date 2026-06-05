import { useState } from 'react'
import { Plus, Save } from 'lucide-react'
import { PageHeader, DataTable, Button, Modal, Input, Select, Textarea, Toast } from '../../components/ui'
import { getMaintenanceRecords, addMaintenanceRecord, getServers } from '../../data/dataStore'

export default function RecordMaintenance() {
  const [records, setRecordsState] = useState(getMaintenanceRecords)
  const servers = getServers()
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)
  const [form, setForm] = useState({ equipment: '', type: 'Repair', description: '', duration: '' })

  const refresh = () => setRecordsState(getMaintenanceRecords())

  const handleSave = () => {
    if (!form.equipment || !form.description) return
    addMaintenanceRecord({
      ...form,
      date: new Date().toISOString().split('T')[0],
    })
    refresh()
    setModalOpen(false)
    setToast({ message: 'Maintenance activity recorded', type: 'success' })
    setForm({ equipment: '', type: 'Repair', description: '', duration: '' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Record Maintenance" description="Record maintenance activities performed" actions={
        <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> New Record</Button>
      } />

      <DataTable
        data={records}
        keyField="id"
        columns={[
          { key: 'date', label: 'Date' },
          { key: 'equipment', label: 'Equipment' },
          { key: 'type', label: 'Type' },
          { key: 'description', label: 'Description' },
          { key: 'duration', label: 'Duration' },
        ]}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Record Maintenance Activity">
        <div className="space-y-4">
          <Select label="Equipment" value={form.equipment} onChange={(e) => setForm({ ...form, equipment: e.target.value })} options={[
            { value: '', label: 'Select equipment' },
            ...servers.map((s) => ({ value: s.id, label: `${s.id} - ${s.name}` })),
            { value: 'CRAC-02', label: 'CRAC-02' },
            { value: 'UPS-A1', label: 'UPS-A1' },
          ]} />
          <Select label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} options={[
            { value: 'Repair', label: 'Repair' },
            { value: 'Inspection', label: 'Inspection' },
            { value: 'Replacement', label: 'Replacement' },
            { value: 'Cleaning', label: 'Cleaning' },
          ]} />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Input label="Duration" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="e.g. 2h 30m" />
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}><Save className="w-4 h-4" /> Save Record</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
