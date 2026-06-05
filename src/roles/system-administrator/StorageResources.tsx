import { useState } from 'react'
import { Plus, HardDrive, Database } from 'lucide-react'
import {
  PageHeader, SectionCard, DataTable, StatusBadge, ProgressBar, Button, Modal,
  Input, Select, Toast, TableActions, ConfirmDialog, StatCard,
} from '../../components/ui'
import {
  getStorageResources, addStorageResource, updateStorageResource, deleteStorageResource,
} from '../../data/dataStore'
import type { StorageResource } from '../../types'

export default function StorageResources() {
  const [storage, setStorageState] = useState(getStorageResources)
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [form, setForm] = useState({ name: '', type: 'SAN', capacity: '10000', used: '0', status: 'healthy' })

  const refresh = () => setStorageState(getStorageResources())

  const totalCapacity = storage.reduce((a, s) => a + s.capacity, 0)
  const totalUsed = storage.reduce((a, s) => a + s.used, 0)
  const usedPct = totalCapacity ? Math.round((totalUsed / totalCapacity) * 100) : 0
  const healthyCount = storage.filter((s) => s.status === 'healthy').length
  const alertCount = storage.filter((s) => s.status === 'warning' || s.status === 'critical').length

  const openCreate = () => {
    setEditingId(null)
    setForm({ name: '', type: 'SAN', capacity: '10000', used: '0', status: 'healthy' })
    setModalOpen(true)
  }

  const openEdit = (s: StorageResource) => {
    setEditingId(s.id)
    setForm({
      name: s.name,
      type: s.type,
      capacity: String(s.capacity),
      used: String(s.used),
      status: s.status,
    })
    setModalOpen(true)
  }

  const requestDelete = (id: string, name: string) => {
    setDeleteTarget({ id, name })
    setConfirmOpen(true)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteStorageResource(deleteTarget.id)
    refresh()
    setToast({ message: 'Storage resource deleted successfully', type: 'success' })
    setDeleteTarget(null)
  }

  const handleSave = () => {
    if (!form.name) return
    const data = {
      name: form.name,
      type: form.type,
      capacity: Number(form.capacity) || 0,
      used: Number(form.used) || 0,
      status: form.status as StorageResource['status'],
    }
    if (editingId) {
      updateStorageResource(editingId, data)
      setToast({ message: 'Storage resource updated successfully', type: 'success' })
    } else {
      addStorageResource(data)
      setToast({ message: 'Storage resource added successfully', type: 'success' })
    }
    refresh()
    setModalOpen(false)
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="Storage Resources"
        description="Manage storage allocation, capacity, and health monitoring"
        actions={<Button onClick={openCreate}><Plus className="w-4 h-4" /> Add Storage</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Total Resources" value={storage.length} icon={<HardDrive className="w-5 h-5" />} color="blue" />
        <StatCard title="Capacity Used" value={`${usedPct}%`} subtitle={`${totalUsed.toLocaleString()} / ${totalCapacity.toLocaleString()} GB`} icon={<Database className="w-5 h-5" />} color="purple" />
        <StatCard title="Healthy" value={healthyCount} icon={<HardDrive className="w-5 h-5" />} color="green" />
        <StatCard title="Warnings" value={alertCount} icon={<HardDrive className="w-5 h-5" />} color="red" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6">
        {storage.map((s) => {
          const pct = s.capacity ? Math.round((s.used / s.capacity) * 100) : 0
          return (
            <div key={s.id} className="panel-card p-4 sm:p-5 group relative">
              <div className="flex justify-between items-start gap-2 mb-3">
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-gray-900 truncate">{s.name}</h3>
                  <p className="text-xs text-gray-500 font-mono mt-0.5">{s.id} · {s.type}</p>
                </div>
                <StatusBadge status={s.status} />
              </div>
              <ProgressBar value={pct} color={pct > 85 ? 'red' : pct > 70 ? 'orange' : 'blue'} />
              <p className="text-xs text-gray-500 mt-2 font-medium">{s.used.toLocaleString()} / {s.capacity.toLocaleString()} GB · {pct}%</p>
              <div className="flex gap-1 justify-end mt-3 pt-3 border-t border-gray-100 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="sm" className="text-xs px-2" onClick={() => openEdit(s)}>Edit</Button>
                <Button variant="ghost" size="sm" className="text-xs px-2 text-red-600 hover:text-red-700" onClick={() => requestDelete(s.id, s.name)}>Delete</Button>
              </div>
            </div>
          )
        })}
      </div>

      <SectionCard title={`All Storage Resources (${storage.length})`} icon={<Database className="w-4 h-4 text-primary-600" />}>
        <DataTable
          data={storage}
          keyField="id"
          columns={[
            { key: 'id', label: 'ID', render: (s) => <span className="font-mono text-xs text-gray-500">{s.id}</span> },
            { key: 'name', label: 'Name', render: (s) => <span className="font-semibold text-gray-900">{s.name}</span> },
            { key: 'type', label: 'Type' },
            { key: 'used', label: 'Usage', render: (s) => (
              <div className="flex items-center gap-2 min-w-[100px]">
                <ProgressBar value={Math.round((s.used / s.capacity) * 100)} color={s.status === 'critical' ? 'red' : s.status === 'warning' ? 'orange' : 'blue'} />
                <span className="text-xs text-gray-500">{Math.round((s.used / s.capacity) * 100)}%</span>
              </div>
            )},
            { key: 'capacity', label: 'Capacity', render: (s) => <span className="text-xs">{s.used.toLocaleString()} / {s.capacity.toLocaleString()} GB</span> },
            { key: 'status', label: 'Status', render: (s) => <StatusBadge status={s.status} /> },
          ]}
          actions={(s) => (
            <TableActions
              onEdit={() => openEdit(s)}
              onDelete={() => requestDelete(s.id, s.name)}
            />
          )}
        />
      </SectionCard>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Storage Resource' : 'Add Storage Resource'} size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Input label="Storage Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="SAN Primary" />
            <Select label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} options={[
              { value: 'SAN', label: 'SAN' },
              { value: 'NAS', label: 'NAS' },
              { value: 'Object', label: 'Object Storage' },
            ]} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <Input label="Capacity (GB)" type="number" min={0} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
            <Input label="Used (GB)" type="number" min={0} value={form.used} onChange={(e) => setForm({ ...form, used: e.target.value })} />
            <Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} options={[
              { value: 'healthy', label: 'Healthy' },
              { value: 'warning', label: 'Warning' },
              { value: 'critical', label: 'Critical' },
            ]} />
          </div>
          {form.capacity && form.used && (
            <div className="panel-card p-3 bg-gray-50/80">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Usage Preview</p>
              <ProgressBar value={Math.min(Math.round((Number(form.used) / Number(form.capacity)) * 100), 100)} color={Number(form.used) / Number(form.capacity) > 0.85 ? 'red' : 'blue'} />
              <p className="text-xs text-gray-500 mt-1.5">{Number(form.used).toLocaleString()} / {Number(form.capacity).toLocaleString()} GB</p>
            </div>
          )}
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingId ? 'Save Changes' : 'Add Storage'}</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title="Delete Storage Resource"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  )
}
