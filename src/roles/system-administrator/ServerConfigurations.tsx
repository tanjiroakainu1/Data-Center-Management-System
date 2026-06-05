import { useState } from 'react'
import { Save, Settings } from 'lucide-react'
import { PageHeader, DataTable, Button, Modal, Input, Select, Toast } from '../../components/ui'
import { getServers, updateServer } from '../../data/dataStore'
import type { ServerConfig } from '../../types'

export default function ServerConfigurations() {
  const [servers, setServersState] = useState(getServers)
  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState<ServerConfig | null>(null)
  const [form, setForm] = useState({ os: '', ip: '', rack: '' })
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)

  const refresh = () => setServersState(getServers())

  const openConfig = (server: ServerConfig) => {
    setSelected(server)
    setForm({ os: server.os, ip: server.ip, rack: server.rack })
    setModalOpen(true)
  }

  const handleSave = () => {
    if (!selected) return
    updateServer(selected.id, form)
    refresh()
    setModalOpen(false)
    setToast({ message: 'Server configuration updated', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Server Configurations" description="Manage server configurations and settings" />

      <DataTable
        data={servers}
        keyField="id"
        columns={[
          { key: 'name', label: 'Server' },
          { key: 'ip', label: 'IP Address' },
          { key: 'os', label: 'Operating System' },
          { key: 'rack', label: 'Rack' },
          { key: 'status', label: 'Status', render: (s) => <span className="capitalize">{s.status}</span> },
        ]}
        actions={(s) => (
          <Button variant="ghost" size="sm" onClick={() => openConfig(s)}><Settings className="w-3.5 h-3.5" /> Configure</Button>
        )}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`Configure ${selected?.name}`}>
        <div className="space-y-4">
          <Input label="IP Address" value={form.ip} onChange={(e) => setForm({ ...form, ip: e.target.value })} />
          <Select label="Operating System" value={form.os} onChange={(e) => setForm({ ...form, os: e.target.value })} options={[
            { value: 'Ubuntu 22.04', label: 'Ubuntu 22.04' },
            { value: 'CentOS 8', label: 'CentOS 8' },
            { value: 'Windows Server 2022', label: 'Windows Server 2022' },
            { value: 'Debian 12', label: 'Debian 12' },
          ]} />
          <Input label="Rack" value={form.rack} onChange={(e) => setForm({ ...form, rack: e.target.value })} />
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}><Save className="w-4 h-4" /> Save</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
