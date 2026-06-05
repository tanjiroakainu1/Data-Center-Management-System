import { useState } from 'react'
import { Send, Plus } from 'lucide-react'
import { PageHeader, DataTable, Button, Modal, Input, Select, Textarea, Toast } from '../../components/ui'
import { getMaintenanceReports, addMaintenanceReport, getServers } from '../../data/dataStore'

export default function SubmitMaintenanceReports() {
  const [reports, setReportsState] = useState(getMaintenanceReports)
  const servers = getServers()
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)
  const [form, setForm] = useState({ title: '', equipment: '', summary: '' })

  const refresh = () => setReportsState(getMaintenanceReports())

  const handleSubmit = () => {
    if (!form.title || !form.summary) return
    addMaintenanceReport({
      ...form,
      status: 'submitted',
      submittedAt: new Date().toLocaleString(),
    })
    refresh()
    setModalOpen(false)
    setToast({ message: 'Maintenance report submitted', type: 'success' })
    setForm({ title: '', equipment: '', summary: '' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Submit Maintenance Reports" description="Submit maintenance reports for completed work" actions={
        <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> New Report</Button>
      } />

      <DataTable
        data={reports}
        keyField="id"
        columns={[
          { key: 'title', label: 'Report' },
          { key: 'equipment', label: 'Equipment' },
          { key: 'summary', label: 'Summary' },
          { key: 'submittedAt', label: 'Submitted' },
          { key: 'status', label: 'Status', render: (r) => <span className="text-green-600 text-xs capitalize">{r.status}</span> },
        ]}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Submit Maintenance Report">
        <div className="space-y-4">
          <Input label="Report Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Select label="Equipment" value={form.equipment} onChange={(e) => setForm({ ...form, equipment: e.target.value })} options={[
            { value: '', label: 'Select equipment' },
            ...servers.map((s) => ({ value: s.id, label: `${s.id} - ${s.name}` })),
            { value: 'CRAC-02', label: 'CRAC-02' },
          ]} />
          <Textarea label="Summary" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} placeholder="Describe work performed, findings, and recommendations..." />
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit}><Send className="w-4 h-4" /> Submit Report</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
