import { useState, useMemo } from 'react'
import { Plus, Server, Cpu, CheckCircle, AlertTriangle, Wrench } from 'lucide-react'
import {
  PageHeader, SectionCard, DataTable, StatusBadge, Button, Modal, Input, Select,
  Toast, TableActions, ConfirmDialog, StatCard, SearchInput, ProgressBar,
} from '../../components/ui'
import {
  getServers, getRacks, addServer, updateServer, deleteServer,
} from '../../data/dataStore'
import type { ServerConfig } from '../../types'

type StatusFilter = 'all' | ServerConfig['status']

export default function UpdateEquipmentStatus() {
  const [equipment, setEquipmentState] = useState(getServers)
  const [racks] = useState(getRacks)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [form, setForm] = useState({
    name: '', rack: '', status: 'online' as ServerConfig['status'],
    cpu: '0', memory: '0', storage: '0', os: 'Ubuntu 22.04', ip: '',
  })

  const refresh = () => setEquipmentState(getServers())

  const filtered = useMemo(() => equipment.filter((e) => {
    const q = search.toLowerCase()
    const matchesSearch = !q || e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) || e.ip.includes(q)
    const matchesStatus = statusFilter === 'all' || e.status === statusFilter
    return matchesSearch && matchesStatus
  }), [equipment, search, statusFilter])

  const stats = useMemo(() => ({
    total: equipment.length,
    online: equipment.filter((e) => e.status === 'online').length,
    offline: equipment.filter((e) => e.status === 'offline').length,
    maintenance: equipment.filter((e) => e.status === 'maintenance').length,
  }), [equipment])

  const openCreate = () => {
    setEditingId(null)
    setForm({
      name: '', rack: racks[0]?.id || '', status: 'online',
      cpu: '0', memory: '0', storage: '0', os: 'Ubuntu 22.04', ip: '',
    })
    setModalOpen(true)
  }

  const openEdit = (e: ServerConfig) => {
    setEditingId(e.id)
    setForm({
      name: e.name, rack: e.rack, status: e.status,
      cpu: String(e.cpu), memory: String(e.memory), storage: String(e.storage),
      os: e.os, ip: e.ip,
    })
    setModalOpen(true)
  }

  const requestDelete = (id: string, name: string) => {
    setDeleteTarget({ id, name })
    setConfirmOpen(true)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteServer(deleteTarget.id)
    refresh()
    setToast({ message: 'Equipment removed successfully', type: 'success' })
    setDeleteTarget(null)
  }

  const handleSave = () => {
    if (!form.name) return
    const data = {
      name: form.name,
      rack: form.rack,
      status: form.status,
      cpu: Number(form.cpu),
      memory: Number(form.memory),
      storage: Number(form.storage),
      os: form.os,
      ip: form.ip || `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    }
    if (editingId) {
      updateServer(editingId, data)
      setToast({ message: 'Equipment updated successfully', type: 'success' })
    } else {
      addServer(data)
      setToast({ message: 'Equipment added successfully', type: 'success' })
    }
    refresh()
    setModalOpen(false)
  }

  const quickStatus = (id: string, status: ServerConfig['status']) => {
    updateServer(id, { status })
    refresh()
    setToast({ message: 'Status updated', type: 'success' })
  }

  const statusFilters: { key: StatusFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: stats.total },
    { key: 'online', label: 'Online', count: stats.online },
    { key: 'offline', label: 'Offline', count: stats.offline },
    { key: 'maintenance', label: 'Maintenance', count: stats.maintenance },
  ]

  const rackName = (rackId: string) => racks.find((r) => r.id === rackId)?.name || rackId

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="Update Equipment Status"
        description="Manage server and equipment status, health metrics, and configuration"
        actions={<Button onClick={openCreate}><Plus className="w-4 h-4" /> Add Equipment</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Total Equipment" value={stats.total} icon={<Server className="w-5 h-5" />} color="blue" />
        <StatCard title="Online" value={stats.online} icon={<CheckCircle className="w-5 h-5" />} color="green" />
        <StatCard title="Offline" value={stats.offline} icon={<AlertTriangle className="w-5 h-5" />} color="red" />
        <StatCard title="Maintenance" value={stats.maintenance} icon={<Wrench className="w-5 h-5" />} color="orange" />
      </div>

      <div className="mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search by name, ID, or IP address…" />
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {statusFilters.map((f) => (
          <Button
            key={f.key}
            variant={statusFilter === f.key ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setStatusFilter(f.key)}
          >
            {f.label} ({f.count})
          </Button>
        ))}
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3 mb-6">
        {filtered.length === 0 ? (
          <div className="panel-card p-8 text-center text-sm text-gray-400">No equipment found</div>
        ) : filtered.map((e) => (
          <div key={e.id} className="panel-card p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-gray-900 text-sm">{e.name}</p>
                <p className="text-xs text-gray-500 font-mono mt-0.5">{e.id} · {rackName(e.rack)}</p>
                <p className="text-xs text-gray-400 font-mono">{e.ip}</p>
              </div>
              <StatusBadge status={e.status} />
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3 text-center">
              <div className="panel-card p-2 bg-gray-50/80">
                <p className="text-[10px] text-gray-400 uppercase font-semibold">CPU</p>
                <p className="text-xs font-bold text-gray-700">{e.cpu}%</p>
              </div>
              <div className="panel-card p-2 bg-gray-50/80">
                <p className="text-[10px] text-gray-400 uppercase font-semibold">Mem</p>
                <p className="text-xs font-bold text-gray-700">{e.memory}%</p>
              </div>
              <div className="panel-card p-2 bg-gray-50/80">
                <p className="text-[10px] text-gray-400 uppercase font-semibold">Disk</p>
                <p className="text-xs font-bold text-gray-700">{e.storage}%</p>
              </div>
            </div>
            <Select
              value={e.status}
              onChange={(ev) => quickStatus(e.id, ev.target.value as ServerConfig['status'])}
              options={[
                { value: 'online', label: 'Online' },
                { value: 'offline', label: 'Offline' },
                { value: 'maintenance', label: 'Maintenance' },
              ]}
            />
            <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
              <Button variant="secondary" size="sm" className="flex-1" onClick={() => openEdit(e)}>Edit</Button>
              <Button variant="ghost" size="sm" className="flex-1 text-red-600" onClick={() => requestDelete(e.id, e.name)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <SectionCard title={`Equipment (${filtered.length})`} icon={<Cpu className="w-4 h-4 text-emerald-600" />}>
          <DataTable
            data={filtered}
            keyField="id"
            columns={[
              { key: 'id', label: 'ID', render: (e) => <span className="font-mono text-xs text-gray-500">{e.id}</span> },
              { key: 'name', label: 'Equipment', render: (e) => <span className="font-semibold text-gray-900">{e.name}</span> },
              { key: 'rack', label: 'Rack', render: (e) => rackName(e.rack) },
              { key: 'ip', label: 'IP', render: (e) => <span className="font-mono text-xs">{e.ip}</span> },
              { key: 'health', label: 'Health', render: (e) => (
                <div className="flex items-center gap-2 min-w-[100px]">
                  <ProgressBar value={Math.round((e.cpu + e.memory + e.storage) / 3)} color="blue" />
                  <span className="text-xs text-gray-500">{e.cpu}/{e.memory}/{e.storage}%</span>
                </div>
              )},
              { key: 'status', label: 'Status', render: (e) => <StatusBadge status={e.status} /> },
              { key: 'quick', label: 'Quick Set', render: (e) => (
                <Select
                  value={e.status}
                  onChange={(ev) => quickStatus(e.id, ev.target.value as ServerConfig['status'])}
                  options={[
                    { value: 'online', label: 'Online' },
                    { value: 'offline', label: 'Offline' },
                    { value: 'maintenance', label: 'Maintenance' },
                  ]}
                />
              )},
            ]}
            actions={(e) => (
              <TableActions onEdit={() => openEdit(e)} onDelete={() => requestDelete(e.id, e.name)} />
            )}
          />
        </SectionCard>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Equipment' : 'Add Equipment'}
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Input label="Equipment Name" value={form.name} onChange={(ev) => setForm({ ...form, name: ev.target.value })} placeholder="Web Server 01" />
            <Input label="IP Address" value={form.ip} onChange={(ev) => setForm({ ...form, ip: ev.target.value })} placeholder="10.0.1.101" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Select label="Rack" value={form.rack} onChange={(ev) => setForm({ ...form, rack: ev.target.value })} options={[
              { value: '', label: 'Select rack' },
              ...racks.map((r) => ({ value: r.id, label: r.name })),
            ]} />
            <Select label="Status" value={form.status} onChange={(ev) => setForm({ ...form, status: ev.target.value as ServerConfig['status'] })} options={[
              { value: 'online', label: 'Online' },
              { value: 'offline', label: 'Offline' },
              { value: 'maintenance', label: 'Maintenance' },
            ]} />
          </div>
          <Select label="Operating System" value={form.os} onChange={(ev) => setForm({ ...form, os: ev.target.value })} options={[
            { value: 'Ubuntu 22.04', label: 'Ubuntu 22.04' },
            { value: 'CentOS 8', label: 'CentOS 8' },
            { value: 'Windows Server 2022', label: 'Windows Server 2022' },
            { value: 'Debian 12', label: 'Debian 12' },
          ]} />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <Input label="CPU (%)" type="number" min={0} max={100} value={form.cpu} onChange={(ev) => setForm({ ...form, cpu: ev.target.value })} />
            <Input label="Memory (%)" type="number" min={0} max={100} value={form.memory} onChange={(ev) => setForm({ ...form, memory: ev.target.value })} />
            <Input label="Storage (%)" type="number" min={0} max={100} value={form.storage} onChange={(ev) => setForm({ ...form, storage: ev.target.value })} />
          </div>
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)} className="w-full sm:w-auto">Cancel</Button>
            <Button onClick={handleSave} className="w-full sm:w-auto">
              <Server className="w-4 h-4" /> {editingId ? 'Save Changes' : 'Add Equipment'}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title="Delete Equipment"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This will remove it from all dashboards and records.`}
        confirmLabel="Delete"
      />
    </div>
  )
}
