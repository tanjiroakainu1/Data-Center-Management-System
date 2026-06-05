import { useState } from 'react'
import { Search, CheckCircle } from 'lucide-react'
import { PageHeader, DataTable, StatusBadge, Button, Modal, Textarea, Toast } from '../../components/ui'
import { getServers, getInspectedEquipment, addInspectedEquipment } from '../../data/dataStore'

export default function InspectEquipment() {
  const [servers, setServersState] = useState(getServers)
  const [inspected, setInspectedState] = useState(getInspectedEquipment)
  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [notes, setNotes] = useState('')
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)

  const refresh = () => {
    setServersState(getServers())
    setInspectedState(getInspectedEquipment())
  }

  const isInspected = (id: string) => inspected.some((e) => e.serverId === id)

  const openInspect = (id: string) => {
    setSelected(id)
    setNotes('')
    setModalOpen(true)
  }

  const submitInspection = () => {
    if (!selected) return
    addInspectedEquipment({
      serverId: selected,
      inspectedAt: new Date().toLocaleString(),
      notes,
    })
    refresh()
    setModalOpen(false)
    setToast({ message: 'Inspection recorded successfully', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Inspect Equipment" description="Inspect servers and equipment" />

      <DataTable
        data={servers}
        keyField="id"
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'name', label: 'Equipment' },
          { key: 'rack', label: 'Location' },
          { key: 'status', label: 'Status', render: (s) => <StatusBadge status={s.status} /> },
          { key: 'inspected', label: 'Inspection', render: (s) => isInspected(s.id) ? <span className="text-green-600 text-xs flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Done</span> : <span className="text-gray-400 text-xs">Pending</span> },
        ]}
        actions={(s) => (
          <Button variant="ghost" size="sm" onClick={() => openInspect(s.id)} disabled={isInspected(s.id)}>
            <Search className="w-3.5 h-3.5" /> Inspect
          </Button>
        )}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Equipment Inspection">
        <div className="space-y-4">
          <Textarea label="Inspection Notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Record findings, issues, recommendations..." />
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={submitInspection}>Submit Inspection</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
