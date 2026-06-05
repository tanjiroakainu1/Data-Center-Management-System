import { useState } from 'react'
import { Plus, Power } from 'lucide-react'
import { PageHeader, DataTable, StatusBadge, Button, Modal, Input, Select, Toast } from '../../components/ui'
import { getNetworkDevices, addNetworkDevice, updateNetworkDevice } from '../../data/dataStore'

export default function NetworkDevices() {
  const [devices, setDevicesState] = useState(getNetworkDevices)
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)
  const [form, setForm] = useState({ name: '', type: 'Switch', ip: '' })

  const refresh = () => setDevicesState(getNetworkDevices())

  const handleAdd = () => {
    if (!form.name || !form.ip) return
    addNetworkDevice({ ...form, status: 'online', uptime: '100%' })
    refresh()
    setModalOpen(false)
    setToast({ message: 'Network device added', type: 'success' })
    setForm({ name: '', type: 'Switch', ip: '' })
  }

  const toggleDevice = (id: string) => {
    const device = devices.find((d) => d.id === id)
    if (!device) return
    updateNetworkDevice(id, { status: device.status === 'online' ? 'offline' : 'online' })
    refresh()
    setToast({ message: 'Device status toggled', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Network Devices" description="Manage and monitor network devices" actions={
        <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Add Device</Button>
      } />

      <DataTable
        data={devices}
        keyField="id"
        columns={[
          { key: 'name', label: 'Device' },
          { key: 'type', label: 'Type' },
          { key: 'ip', label: 'IP Address' },
          { key: 'uptime', label: 'Uptime' },
          { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
        ]}
        actions={(d) => (
          <Button variant="ghost" size="sm" onClick={() => toggleDevice(d.id)}><Power className="w-3.5 h-3.5" /> Toggle</Button>
        )}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Network Device">
        <div className="space-y-4">
          <Input label="Device Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Select label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} options={[
            { value: 'Switch', label: 'Switch' },
            { value: 'Router', label: 'Router' },
            { value: 'Firewall', label: 'Firewall' },
          ]} />
          <Input label="IP Address" value={form.ip} onChange={(e) => setForm({ ...form, ip: e.target.value })} />
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Add</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
