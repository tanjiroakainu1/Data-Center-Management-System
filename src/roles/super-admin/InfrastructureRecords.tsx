import { useState } from 'react'
import { Server, HardDrive, Network, Database, Plus } from 'lucide-react'
import {
  PageHeader, SectionCard, DataTable, StatusBadge, ProgressBar,
  Button, Modal, Input, Select, Toast, TableActions, ConfirmDialog, StatCard,
} from '../../components/ui'
import {
  getServers, getRacks, getNetworkDevices, getStorageResources,
  addServer, updateServer, deleteServer,
  addRack, updateRack, deleteRack,
  addNetworkDevice, updateNetworkDevice, deleteNetworkDevice,
  addStorageResource, updateStorageResource, deleteStorageResource,
} from '../../data/dataStore'
import type { ServerConfig, Rack, NetworkDevice, StorageResource } from '../../types'

type EntityType = 'server' | 'rack' | 'network' | 'storage'

export default function InfrastructureRecords() {
  const [servers, setServers] = useState(getServers)
  const [racks, setRacks] = useState(getRacks)
  const [networkDevices, setNetworkDevices] = useState(getNetworkDevices)
  const [storageResources, setStorageResources] = useState(getStorageResources)

  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [entityType, setEntityType] = useState<EntityType>('server')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{ type: EntityType; id: string; name: string } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const [serverForm, setServerForm] = useState({ name: '', rack: '', status: 'online', cpu: '0', memory: '0', storage: '0', os: 'Ubuntu 22.04', ip: '' })
  const [rackForm, setRackForm] = useState({ name: '', location: '', capacity: '42', occupied: '0', status: 'available' })
  const [networkForm, setNetworkForm] = useState({ name: '', type: 'Switch', ip: '', status: 'online', uptime: '100%' })
  const [storageForm, setStorageForm] = useState({ name: '', type: 'SAN', capacity: '10000', used: '0', status: 'healthy' })

  const refresh = () => {
    setServers(getServers())
    setRacks(getRacks())
    setNetworkDevices(getNetworkDevices())
    setStorageResources(getStorageResources())
  }

  const openAdd = (type: EntityType) => {
    setEntityType(type)
    setEditingId(null)
    setServerForm({ name: '', rack: racks[0]?.id || '', status: 'online', cpu: '0', memory: '0', storage: '0', os: 'Ubuntu 22.04', ip: '' })
    setRackForm({ name: '', location: '', capacity: '42', occupied: '0', status: 'available' })
    setNetworkForm({ name: '', type: 'Switch', ip: '', status: 'online', uptime: '100%' })
    setStorageForm({ name: '', type: 'SAN', capacity: '10000', used: '0', status: 'healthy' })
    setModalOpen(true)
  }

  const openEditServer = (s: ServerConfig) => {
    setEntityType('server')
    setEditingId(s.id)
    setServerForm({ name: s.name, rack: s.rack, status: s.status, cpu: String(s.cpu), memory: String(s.memory), storage: String(s.storage), os: s.os, ip: s.ip })
    setModalOpen(true)
  }

  const openEditRack = (r: Rack) => {
    setEntityType('rack')
    setEditingId(r.id)
    setRackForm({ name: r.name, location: r.location, capacity: String(r.capacity), occupied: String(r.occupied), status: r.status })
    setModalOpen(true)
  }

  const openEditNetwork = (d: NetworkDevice) => {
    setEntityType('network')
    setEditingId(d.id)
    setNetworkForm({ name: d.name, type: d.type, ip: d.ip, status: d.status, uptime: d.uptime })
    setModalOpen(true)
  }

  const openEditStorage = (s: StorageResource) => {
    setEntityType('storage')
    setEditingId(s.id)
    setStorageForm({ name: s.name, type: s.type, capacity: String(s.capacity), used: String(s.used), status: s.status })
    setModalOpen(true)
  }

  const requestDelete = (type: EntityType, id: string, name: string) => {
    setDeleteTarget({ type, id, name })
    setConfirmOpen(true)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    const { type, id } = deleteTarget
    if (type === 'server') deleteServer(id)
    else if (type === 'rack') deleteRack(id)
    else if (type === 'network') deleteNetworkDevice(id)
    else deleteStorageResource(id)
    refresh()
    setToast({ message: 'Record deleted successfully', type: 'success' })
    setDeleteTarget(null)
  }

  const handleSave = () => {
    if (entityType === 'server') {
      if (!serverForm.name) return
      const data = {
        name: serverForm.name, rack: serverForm.rack,
        status: serverForm.status as ServerConfig['status'],
        cpu: Number(serverForm.cpu), memory: Number(serverForm.memory), storage: Number(serverForm.storage),
        os: serverForm.os, ip: serverForm.ip,
      }
      if (editingId) { updateServer(editingId, data); setToast({ message: 'Server updated', type: 'success' }) }
      else { addServer(data); setToast({ message: 'Server added', type: 'success' }) }
    } else if (entityType === 'rack') {
      if (!rackForm.name) return
      const data = {
        name: rackForm.name, location: rackForm.location,
        capacity: Number(rackForm.capacity), occupied: Number(rackForm.occupied),
        status: rackForm.status as Rack['status'],
      }
      if (editingId) { updateRack(editingId, data); setToast({ message: 'Rack updated', type: 'success' }) }
      else { addRack(data); setToast({ message: 'Rack added', type: 'success' }) }
    } else if (entityType === 'network') {
      if (!networkForm.name || !networkForm.ip) return
      const data = {
        name: networkForm.name, type: networkForm.type, ip: networkForm.ip,
        status: networkForm.status as NetworkDevice['status'], uptime: networkForm.uptime,
      }
      if (editingId) { updateNetworkDevice(editingId, data); setToast({ message: 'Network device updated', type: 'success' }) }
      else { addNetworkDevice(data); setToast({ message: 'Network device added', type: 'success' }) }
    } else {
      if (!storageForm.name) return
      const data = {
        name: storageForm.name, type: storageForm.type,
        capacity: Number(storageForm.capacity), used: Number(storageForm.used),
        status: storageForm.status as StorageResource['status'],
      }
      if (editingId) { updateStorageResource(editingId, data); setToast({ message: 'Storage updated', type: 'success' }) }
      else { addStorageResource(data); setToast({ message: 'Storage added', type: 'success' }) }
    }
    refresh()
    setModalOpen(false)
  }

  const modalTitles: Record<EntityType, string> = {
    server: editingId ? 'Edit Server' : 'Add Server',
    rack: editingId ? 'Edit Rack' : 'Add Rack',
    network: editingId ? 'Edit Network Device' : 'Add Network Device',
    storage: editingId ? 'Edit Storage' : 'Add Storage',
  }

  const onlineServers = servers.filter((s) => s.status === 'online').length

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="Infrastructure Records"
        description="Manage all servers, racks, network devices, and storage across the data center"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Servers" value={servers.length} subtitle={`${onlineServers} online`} icon={<Server className="w-5 h-5" />} color="blue" />
        <StatCard title="Racks" value={racks.length} subtitle={`${racks.filter((r) => r.status === 'available').length} available`} icon={<HardDrive className="w-5 h-5" />} color="purple" />
        <StatCard title="Network" value={networkDevices.length} subtitle={`${networkDevices.filter((d) => d.status === 'online').length} online`} icon={<Network className="w-5 h-5" />} color="green" />
        <StatCard title="Storage" value={storageResources.length} subtitle={`${storageResources.filter((s) => s.status === 'healthy').length} healthy`} icon={<Database className="w-5 h-5" />} color="orange" />
      </div>

      <div className="space-y-6">
        <SectionCard
          title="Servers"
          icon={<Server className="w-4 h-4 text-primary-600" />}
          actions={<Button size="sm" onClick={() => openAdd('server')}><Plus className="w-3.5 h-3.5" /> Add Server</Button>}
        >
          <DataTable
            data={servers}
            keyField="id"
            columns={[
              { key: 'id', label: 'ID', render: (s) => <span className="font-mono text-xs text-gray-500">{s.id}</span> },
              { key: 'name', label: 'Name', render: (s) => <span className="font-medium text-gray-900">{s.name}</span> },
              { key: 'rack', label: 'Rack' },
              { key: 'ip', label: 'IP', render: (s) => <span className="font-mono text-xs">{s.ip}</span> },
              { key: 'status', label: 'Status', render: (s) => <StatusBadge status={s.status} /> },
              { key: 'cpu', label: 'CPU', render: (s) => <div className="w-20"><ProgressBar value={s.cpu} color="blue" /></div> },
              { key: 'memory', label: 'Memory', render: (s) => <div className="w-20"><ProgressBar value={s.memory} color="green" /></div> },
            ]}
            actions={(s) => <TableActions onEdit={() => openEditServer(s)} onDelete={() => requestDelete('server', s.id, s.name)} />}
          />
        </SectionCard>

        <SectionCard
          title="Racks"
          icon={<HardDrive className="w-4 h-4 text-purple-600" />}
          actions={<Button size="sm" onClick={() => openAdd('rack')}><Plus className="w-3.5 h-3.5" /> Add Rack</Button>}
        >
          <DataTable
            data={racks}
            keyField="id"
            columns={[
              { key: 'name', label: 'Rack', render: (r) => <span className="font-medium text-gray-900">{r.name}</span> },
              { key: 'location', label: 'Location' },
              { key: 'occupied', label: 'Occupancy', render: (r) => (
                <div className="flex items-center gap-2 min-w-[120px]">
                  <ProgressBar value={r.occupied} max={r.capacity} color="purple" />
                  <span className="text-xs text-gray-500 whitespace-nowrap">{r.occupied}/{r.capacity}U</span>
                </div>
              )},
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]}
            actions={(r) => <TableActions onEdit={() => openEditRack(r)} onDelete={() => requestDelete('rack', r.id, r.name)} />}
          />
        </SectionCard>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <SectionCard
            title="Network Devices"
            icon={<Network className="w-4 h-4 text-emerald-600" />}
            actions={<Button size="sm" onClick={() => openAdd('network')}><Plus className="w-3.5 h-3.5" /> Add</Button>}
          >
            <DataTable
              data={networkDevices}
              keyField="id"
              columns={[
                { key: 'name', label: 'Device', render: (d) => <span className="font-medium text-gray-900">{d.name}</span> },
                { key: 'type', label: 'Type' },
                { key: 'ip', label: 'IP', render: (d) => <span className="font-mono text-xs">{d.ip}</span> },
                { key: 'uptime', label: 'Uptime' },
                { key: 'status', label: 'Status', render: (d) => <StatusBadge status={d.status} /> },
              ]}
              actions={(d) => <TableActions onEdit={() => openEditNetwork(d)} onDelete={() => requestDelete('network', d.id, d.name)} />}
            />
          </SectionCard>

          <SectionCard
            title="Storage Resources"
            icon={<Database className="w-4 h-4 text-orange-600" />}
            actions={<Button size="sm" onClick={() => openAdd('storage')}><Plus className="w-3.5 h-3.5" /> Add</Button>}
          >
            <DataTable
              data={storageResources}
              keyField="id"
              columns={[
                { key: 'name', label: 'Storage', render: (s) => <span className="font-medium text-gray-900">{s.name}</span> },
                { key: 'type', label: 'Type' },
                { key: 'used', label: 'Usage', render: (s) => (
                  <div className="flex items-center gap-2 min-w-[100px]">
                    <ProgressBar value={Math.round((s.used / s.capacity) * 100)} color="orange" />
                    <span className="text-xs text-gray-500">{Math.round((s.used / s.capacity) * 100)}%</span>
                  </div>
                )},
                { key: 'status', label: 'Status', render: (s) => <StatusBadge status={s.status} /> },
              ]}
              actions={(s) => <TableActions onEdit={() => openEditStorage(s)} onDelete={() => requestDelete('storage', s.id, s.name)} />}
            />
          </SectionCard>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitles[entityType]} size="lg">
        <div className="space-y-4">
          {entityType === 'server' && (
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
                  { value: 'online', label: 'Online' }, { value: 'offline', label: 'Offline' }, { value: 'maintenance', label: 'Maintenance' },
                ]} />
              </div>
              <Select label="Operating System" value={serverForm.os} onChange={(e) => setServerForm({ ...serverForm, os: e.target.value })} options={[
                { value: 'Ubuntu 22.04', label: 'Ubuntu 22.04' }, { value: 'CentOS 8', label: 'CentOS 8' },
                { value: 'Windows Server 2022', label: 'Windows Server 2022' }, { value: 'Debian 12', label: 'Debian 12' },
              ]} />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <Input label="CPU (%)" type="number" min={0} max={100} value={serverForm.cpu} onChange={(e) => setServerForm({ ...serverForm, cpu: e.target.value })} />
                <Input label="Memory (%)" type="number" min={0} max={100} value={serverForm.memory} onChange={(e) => setServerForm({ ...serverForm, memory: e.target.value })} />
                <Input label="Storage (%)" type="number" min={0} max={100} value={serverForm.storage} onChange={(e) => setServerForm({ ...serverForm, storage: e.target.value })} />
              </div>
            </>
          )}

          {entityType === 'rack' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Input label="Rack Name" value={rackForm.name} onChange={(e) => setRackForm({ ...rackForm, name: e.target.value })} placeholder="Rack A-01" />
                <Input label="Location" value={rackForm.location} onChange={(e) => setRackForm({ ...rackForm, location: e.target.value })} placeholder="Hall A, Row 1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <Input label="Capacity (U)" type="number" value={rackForm.capacity} onChange={(e) => setRackForm({ ...rackForm, capacity: e.target.value })} />
                <Input label="Occupied (U)" type="number" value={rackForm.occupied} onChange={(e) => setRackForm({ ...rackForm, occupied: e.target.value })} />
                <Select label="Status" value={rackForm.status} onChange={(e) => setRackForm({ ...rackForm, status: e.target.value })} options={[
                  { value: 'available', label: 'Available' }, { value: 'full', label: 'Full' }, { value: 'maintenance', label: 'Maintenance' },
                ]} />
              </div>
            </>
          )}

          {entityType === 'network' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Input label="Device Name" value={networkForm.name} onChange={(e) => setNetworkForm({ ...networkForm, name: e.target.value })} />
                <Select label="Type" value={networkForm.type} onChange={(e) => setNetworkForm({ ...networkForm, type: e.target.value })} options={[
                  { value: 'Switch', label: 'Switch' }, { value: 'Router', label: 'Router' }, { value: 'Firewall', label: 'Firewall' },
                ]} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <Input label="IP Address" value={networkForm.ip} onChange={(e) => setNetworkForm({ ...networkForm, ip: e.target.value })} />
                <Input label="Uptime" value={networkForm.uptime} onChange={(e) => setNetworkForm({ ...networkForm, uptime: e.target.value })} />
                <Select label="Status" value={networkForm.status} onChange={(e) => setNetworkForm({ ...networkForm, status: e.target.value })} options={[
                  { value: 'online', label: 'Online' }, { value: 'offline', label: 'Offline' },
                ]} />
              </div>
            </>
          )}

          {entityType === 'storage' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Input label="Storage Name" value={storageForm.name} onChange={(e) => setStorageForm({ ...storageForm, name: e.target.value })} />
                <Select label="Type" value={storageForm.type} onChange={(e) => setStorageForm({ ...storageForm, type: e.target.value })} options={[
                  { value: 'SAN', label: 'SAN' }, { value: 'NAS', label: 'NAS' }, { value: 'Object', label: 'Object Storage' },
                ]} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <Input label="Capacity (GB)" type="number" value={storageForm.capacity} onChange={(e) => setStorageForm({ ...storageForm, capacity: e.target.value })} />
                <Input label="Used (GB)" type="number" value={storageForm.used} onChange={(e) => setStorageForm({ ...storageForm, used: e.target.value })} />
                <Select label="Status" value={storageForm.status} onChange={(e) => setStorageForm({ ...storageForm, status: e.target.value })} options={[
                  { value: 'healthy', label: 'Healthy' }, { value: 'warning', label: 'Warning' }, { value: 'critical', label: 'Critical' },
                ]} />
              </div>
            </>
          )}

          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingId ? 'Save Changes' : 'Add Record'}</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title="Delete Record"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  )
}
