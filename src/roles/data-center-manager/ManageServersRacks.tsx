import { useState } from 'react'
import { Plus, Server, HardDrive } from 'lucide-react'
import {
  PageHeader, SectionCard, DataTable, StatusBadge, Button, Modal, Input, Select,
  Toast, ProgressBar, TableActions, ConfirmDialog, StatCard,
} from '../../components/ui'
import {
  getServers, getRacks, addServer, updateServer, deleteServer,
  addRack, updateRack, deleteRack,
} from '../../data/dataStore'
import type { ServerConfig, Rack } from '../../types'

type Tab = 'servers' | 'racks'
type ModalMode = 'server' | 'rack'

export default function ManageServersRacks() {
  const [servers, setServersState] = useState(getServers)
  const [racks, setRacksState] = useState(getRacks)
  const [tab, setTab] = useState<Tab>('servers')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [modalMode, setModalMode] = useState<ModalMode>('server')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{ type: Tab; id: string; name: string } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const [serverForm, setServerForm] = useState({
    name: '', rack: '', status: 'online', cpu: '0', memory: '0', storage: '0', os: 'Ubuntu 22.04', ip: '',
  })
  const [rackForm, setRackForm] = useState({
    name: '', location: '', capacity: '42', occupied: '0', status: 'available',
  })

  const refresh = () => {
    setServersState(getServers())
    setRacksState(getRacks())
  }

  const openAddServer = () => {
    setModalMode('server')
    setEditingId(null)
    setServerForm({
      name: '', rack: racks[0]?.id || '', status: 'online',
      cpu: '0', memory: '0', storage: '0', os: 'Ubuntu 22.04', ip: '',
    })
    setModalOpen(true)
  }

  const openAddRack = () => {
    setModalMode('rack')
    setEditingId(null)
    setRackForm({ name: '', location: '', capacity: '42', occupied: '0', status: 'available' })
    setModalOpen(true)
  }

  const openEditServer = (s: ServerConfig) => {
    setModalMode('server')
    setEditingId(s.id)
    setServerForm({
      name: s.name, rack: s.rack, status: s.status,
      cpu: String(s.cpu), memory: String(s.memory), storage: String(s.storage),
      os: s.os, ip: s.ip,
    })
    setModalOpen(true)
  }

  const openEditRack = (r: Rack) => {
    setModalMode('rack')
    setEditingId(r.id)
    setRackForm({
      name: r.name, location: r.location,
      capacity: String(r.capacity), occupied: String(r.occupied), status: r.status,
    })
    setModalOpen(true)
  }

  const requestDelete = (type: Tab, id: string, name: string) => {
    setDeleteTarget({ type, id, name })
    setConfirmOpen(true)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    if (deleteTarget.type === 'servers') {
      deleteServer(deleteTarget.id)
      setToast({ message: 'Server deleted successfully', type: 'success' })
    } else {
      deleteRack(deleteTarget.id)
      setToast({ message: 'Rack deleted successfully', type: 'success' })
    }
    refresh()
    setDeleteTarget(null)
  }

  const handleSave = () => {
    if (modalMode === 'server') {
      if (!serverForm.name) return
      const data = {
        name: serverForm.name,
        rack: serverForm.rack,
        status: serverForm.status as ServerConfig['status'],
        cpu: Number(serverForm.cpu),
        memory: Number(serverForm.memory),
        storage: Number(serverForm.storage),
        os: serverForm.os,
        ip: serverForm.ip || `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      }
      if (editingId) {
        updateServer(editingId, data)
        setToast({ message: 'Server updated successfully', type: 'success' })
      } else {
        addServer(data)
        setToast({ message: 'Server registered successfully', type: 'success' })
      }
    } else {
      if (!rackForm.name || !rackForm.location) return
      const data = {
        name: rackForm.name,
        location: rackForm.location,
        capacity: Number(rackForm.capacity),
        occupied: Number(rackForm.occupied),
        status: rackForm.status as Rack['status'],
      }
      if (editingId) {
        updateRack(editingId, data)
        setToast({ message: 'Rack updated successfully', type: 'success' })
      } else {
        addRack(data)
        setToast({ message: 'Rack added successfully', type: 'success' })
      }
    }
    refresh()
    setModalOpen(false)
  }

  const rackName = (rackId: string) => racks.find((r) => r.id === rackId)?.name || rackId
  const serversOnRack = deleteTarget?.type === 'racks'
    ? servers.filter((s) => s.rack === deleteTarget.id).length
    : 0

  const onlineServers = servers.filter((s) => s.status === 'online').length
  const availableRacks = racks.filter((r) => r.status === 'available').length

  const modalTitle = modalMode === 'server'
    ? (editingId ? 'Edit Server' : 'Register Server')
    : (editingId ? 'Edit Rack' : 'Add Rack')

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="Servers & Racks"
        description="Manage servers and rack allocation across the data center"
        actions={
          tab === 'servers'
            ? <Button onClick={openAddServer}><Plus className="w-4 h-4" /> Register Server</Button>
            : <Button onClick={openAddRack}><Plus className="w-4 h-4" /> Add Rack</Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Total Servers" value={servers.length} subtitle={`${onlineServers} online`} icon={<Server className="w-5 h-5" />} color="blue" />
        <StatCard title="Total Racks" value={racks.length} subtitle={`${availableRacks} available`} icon={<HardDrive className="w-5 h-5" />} color="purple" />
        <StatCard title="Avg CPU Load" value={`${servers.length ? Math.round(servers.reduce((a, s) => a + s.cpu, 0) / servers.length) : 0}%`} icon={<Server className="w-5 h-5" />} color="orange" />
        <StatCard title="Rack Capacity" value={`${racks.reduce((a, r) => a + r.occupied, 0)}/${racks.reduce((a, r) => a + r.capacity, 0)}U`} icon={<HardDrive className="w-5 h-5" />} color="green" />
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        <Button variant={tab === 'servers' ? 'primary' : 'secondary'} size="sm" onClick={() => setTab('servers')}>
          <Server className="w-3.5 h-3.5" /> Servers ({servers.length})
        </Button>
        <Button variant={tab === 'racks' ? 'primary' : 'secondary'} size="sm" onClick={() => setTab('racks')}>
          <HardDrive className="w-3.5 h-3.5" /> Racks ({racks.length})
        </Button>
      </div>

      {tab === 'servers' ? (
        <SectionCard title={`Servers (${servers.length})`} icon={<Server className="w-4 h-4 text-primary-600" />}>
          <DataTable
            data={servers}
            keyField="id"
            columns={[
              { key: 'id', label: 'ID', render: (s) => <span className="font-mono text-xs text-gray-500">{s.id}</span> },
              { key: 'name', label: 'Name', render: (s) => <span className="font-semibold text-gray-900">{s.name}</span> },
              { key: 'rack', label: 'Rack', render: (s) => rackName(s.rack) },
              { key: 'ip', label: 'IP', render: (s) => <span className="font-mono text-xs">{s.ip}</span> },
              { key: 'status', label: 'Status', render: (s) => <StatusBadge status={s.status} /> },
              { key: 'cpu', label: 'CPU', render: (s) => (
                <div className="flex items-center gap-2 min-w-[80px]">
                  <ProgressBar value={s.cpu} color="blue" />
                  <span className="text-xs text-gray-500">{s.cpu}%</span>
                </div>
              )},
              { key: 'memory', label: 'Memory', render: (s) => (
                <div className="flex items-center gap-2 min-w-[80px]">
                  <ProgressBar value={s.memory} color="green" />
                  <span className="text-xs text-gray-500">{s.memory}%</span>
                </div>
              )},
            ]}
            actions={(s) => (
              <TableActions
                onEdit={() => openEditServer(s)}
                onDelete={() => requestDelete('servers', s.id, s.name)}
              />
            )}
          />
        </SectionCard>
      ) : (
        <SectionCard title={`Racks (${racks.length})`} icon={<HardDrive className="w-4 h-4 text-purple-600" />}>
          <DataTable
            data={racks}
            keyField="id"
            columns={[
              { key: 'id', label: 'ID', render: (r) => <span className="font-mono text-xs text-gray-500">{r.id}</span> },
              { key: 'name', label: 'Rack', render: (r) => <span className="font-semibold text-gray-900">{r.name}</span> },
              { key: 'location', label: 'Location' },
              { key: 'occupied', label: 'Occupancy', render: (r) => (
                <div className="flex items-center gap-2 min-w-[100px]">
                  <ProgressBar value={Math.round((r.occupied / r.capacity) * 100)} color="purple" />
                  <span className="text-xs text-gray-500">{r.occupied}/{r.capacity}U</span>
                </div>
              )},
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
              { key: 'servers', label: 'Servers', render: (r) => (
                <span className="text-xs font-medium text-gray-600">{servers.filter((s) => s.rack === r.id).length} assigned</span>
              )},
            ]}
            actions={(r) => (
              <TableActions
                onEdit={() => openEditRack(r)}
                onDelete={() => requestDelete('racks', r.id, r.name)}
              />
            )}
          />
        </SectionCard>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} size="lg">
        <div className="space-y-4">
          {modalMode === 'server' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Input label="Server Name" value={serverForm.name} onChange={(e) => setServerForm({ ...serverForm, name: e.target.value })} placeholder="Web Server 01" />
                <Input label="IP Address" value={serverForm.ip} onChange={(e) => setServerForm({ ...serverForm, ip: e.target.value })} placeholder="10.0.1.101" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Select label="Rack" value={serverForm.rack} onChange={(e) => setServerForm({ ...serverForm, rack: e.target.value })} options={[
                  { value: '', label: 'Select rack' },
                  ...racks.map((r) => ({ value: r.id, label: r.name })),
                ]} />
                <Select label="Status" value={serverForm.status} onChange={(e) => setServerForm({ ...serverForm, status: e.target.value })} options={[
                  { value: 'online', label: 'Online' },
                  { value: 'offline', label: 'Offline' },
                  { value: 'maintenance', label: 'Maintenance' },
                ]} />
              </div>
              <Select label="Operating System" value={serverForm.os} onChange={(e) => setServerForm({ ...serverForm, os: e.target.value })} options={[
                { value: 'Ubuntu 22.04', label: 'Ubuntu 22.04' },
                { value: 'CentOS 8', label: 'CentOS 8' },
                { value: 'Windows Server 2022', label: 'Windows Server 2022' },
                { value: 'Debian 12', label: 'Debian 12' },
              ]} />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <Input label="CPU (%)" type="number" min={0} max={100} value={serverForm.cpu} onChange={(e) => setServerForm({ ...serverForm, cpu: e.target.value })} />
                <Input label="Memory (%)" type="number" min={0} max={100} value={serverForm.memory} onChange={(e) => setServerForm({ ...serverForm, memory: e.target.value })} />
                <Input label="Storage (%)" type="number" min={0} max={100} value={serverForm.storage} onChange={(e) => setServerForm({ ...serverForm, storage: e.target.value })} />
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Input label="Rack Name" value={rackForm.name} onChange={(e) => setRackForm({ ...rackForm, name: e.target.value })} placeholder="Rack A-01" />
                <Input label="Location" value={rackForm.location} onChange={(e) => setRackForm({ ...rackForm, location: e.target.value })} placeholder="Hall A, Row 1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <Input label="Capacity (U)" type="number" min={1} value={rackForm.capacity} onChange={(e) => setRackForm({ ...rackForm, capacity: e.target.value })} />
                <Input label="Occupied (U)" type="number" min={0} value={rackForm.occupied} onChange={(e) => setRackForm({ ...rackForm, occupied: e.target.value })} />
                <Select label="Status" value={rackForm.status} onChange={(e) => setRackForm({ ...rackForm, status: e.target.value })} options={[
                  { value: 'available', label: 'Available' },
                  { value: 'full', label: 'Full' },
                  { value: 'maintenance', label: 'Maintenance' },
                ]} />
              </div>
            </>
          )}
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingId ? 'Save Changes' : modalMode === 'server' ? 'Register Server' : 'Add Rack'}</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title={deleteTarget?.type === 'servers' ? 'Delete Server' : 'Delete Rack'}
        message={
          deleteTarget?.type === 'racks' && serversOnRack > 0
            ? `Delete "${deleteTarget.name}"? ${serversOnRack} server(s) are assigned to this rack. They will keep the rack reference.`
            : `Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`
        }
        confirmLabel="Delete"
      />
    </div>
  )
}
