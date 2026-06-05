import { useState, useMemo } from 'react'
import { Plus, Play, CheckCircle, Wrench, Clock, AlertCircle } from 'lucide-react'
import {
  PageHeader, SectionCard, DataTable, StatusBadge, Button, Modal, Input, Select,
  Toast, TableActions, ConfirmDialog, StatCard, SearchInput,
} from '../../components/ui'
import { useAuth } from '../../context/AuthContext'
import {
  getWorkOrders, addWorkOrder, updateWorkOrder, deleteWorkOrder,
  getServers, getCoolingUnits, getNetworkDevices, getRacks,
} from '../../data/dataStore'
import { getPublicUsers } from '../../data/userStore'
import type { WorkOrder } from '../../types'

type StatusFilter = 'all' | WorkOrder['status']

export default function HardwareMaintenance() {
  const { user } = useAuth()
  const [orders, setOrdersState] = useState(getWorkOrders)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [form, setForm] = useState({
    title: '', equipment: '', technician: '', status: 'open' as WorkOrder['status'], createdAt: '',
  })

  const technicians = getPublicUsers().filter((u) => u.role === 'technician' && u.status === 'active')

  const equipmentOptions = useMemo(() => {
    const servers = getServers().map((s) => ({ value: s.id, label: `${s.id} — ${s.name}` }))
    const cooling = getCoolingUnits().map((c) => ({ value: c.name, label: c.name }))
    const network = getNetworkDevices().map((d) => ({ value: d.name, label: d.name }))
    const racks = getRacks().map((r) => ({ value: r.id, label: r.name }))
    return [...servers, ...cooling, ...network, ...racks]
  }, [])

  const refresh = () => setOrdersState(getWorkOrders())

  const myOrders = useMemo(() => orders.filter((o) => o.technician === user?.name), [orders, user?.name])

  const filtered = useMemo(() => myOrders.filter((o) => {
    const q = search.toLowerCase()
    const matchesSearch = !q || o.title.toLowerCase().includes(q) || o.equipment.toLowerCase().includes(q) || o.id.toLowerCase().includes(q)
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter
    return matchesSearch && matchesStatus
  }), [myOrders, search, statusFilter])

  const stats = useMemo(() => ({
    total: myOrders.length,
    open: myOrders.filter((o) => o.status === 'open').length,
    inProgress: myOrders.filter((o) => o.status === 'in-progress').length,
    completed: myOrders.filter((o) => o.status === 'completed').length,
  }), [myOrders])

  const openCreate = () => {
    setEditingId(null)
    setForm({
      title: '',
      equipment: equipmentOptions[0]?.value || '',
      technician: user?.name || '',
      status: 'open',
      createdAt: new Date().toISOString().split('T')[0],
    })
    setModalOpen(true)
  }

  const openEdit = (o: WorkOrder) => {
    setEditingId(o.id)
    setForm({
      title: o.title,
      equipment: o.equipment,
      technician: o.technician,
      status: o.status,
      createdAt: o.createdAt,
    })
    setModalOpen(true)
  }

  const requestDelete = (id: string, title: string) => {
    setDeleteTarget({ id, title })
    setConfirmOpen(true)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteWorkOrder(deleteTarget.id)
    refresh()
    setToast({ message: 'Work order deleted successfully', type: 'success' })
    setDeleteTarget(null)
  }

  const handleSave = () => {
    if (!form.title || !form.equipment) return
    const data = {
      title: form.title,
      equipment: form.equipment,
      technician: form.technician || user?.name || 'Tech User',
      status: form.status,
      createdAt: form.createdAt || new Date().toISOString().split('T')[0],
    }
    if (editingId) {
      updateWorkOrder(editingId, data)
      setToast({ message: 'Work order updated successfully', type: 'success' })
    } else {
      addWorkOrder(data)
      setToast({ message: 'Work order created successfully', type: 'success' })
    }
    refresh()
    setModalOpen(false)
  }

  const startWork = (id: string) => {
    updateWorkOrder(id, { status: 'in-progress' })
    refresh()
    setToast({ message: 'Work order started', type: 'success' })
  }

  const completeWork = (id: string) => {
    updateWorkOrder(id, { status: 'completed' })
    refresh()
    setToast({ message: 'Work order completed', type: 'success' })
  }

  const statusFilters: { key: StatusFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: stats.total },
    { key: 'open', label: 'Open', count: stats.open },
    { key: 'in-progress', label: 'In Progress', count: stats.inProgress },
    { key: 'completed', label: 'Completed', count: stats.completed },
  ]

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="Hardware Maintenance"
        description="Perform, track, and manage your assigned hardware maintenance work orders"
        actions={<Button onClick={openCreate}><Plus className="w-4 h-4" /> New Work Order</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="My Work Orders" value={stats.total} icon={<Wrench className="w-5 h-5" />} color="orange" />
        <StatCard title="Open" value={stats.open} icon={<AlertCircle className="w-5 h-5" />} color="blue" />
        <StatCard title="In Progress" value={stats.inProgress} icon={<Clock className="w-5 h-5" />} color="purple" />
        <StatCard title="Completed" value={stats.completed} icon={<CheckCircle className="w-5 h-5" />} color="green" />
      </div>

      <div className="mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search work orders, equipment, or ID…" />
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
          <div className="panel-card p-8 text-center text-sm text-gray-400">No work orders found</div>
        ) : filtered.map((o) => (
          <div key={o.id} className="panel-card p-4 ring-1 ring-orange-100/80">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-gray-900 text-sm leading-snug">{o.title}</p>
                <p className="text-xs text-gray-500 font-mono mt-0.5">{o.equipment} · {o.id}</p>
              </div>
              <StatusBadge status={o.status} />
            </div>
            <p className="text-xs text-gray-400 mb-3">Created {o.createdAt}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {o.status === 'open' && (
                <Button variant="secondary" size="sm" onClick={() => startWork(o.id)}>
                  <Play className="w-3.5 h-3.5" /> Start
                </Button>
              )}
              {o.status === 'in-progress' && (
                <Button variant="secondary" size="sm" onClick={() => completeWork(o.id)}>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Complete
                </Button>
              )}
            </div>
            <div className="flex gap-2 pt-3 border-t border-gray-100">
              <Button variant="ghost" size="sm" className="flex-1" onClick={() => openEdit(o)}>Edit</Button>
              <Button variant="ghost" size="sm" className="flex-1 text-red-600" onClick={() => requestDelete(o.id, o.title)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <SectionCard title={`My Work Orders (${filtered.length})`} icon={<Wrench className="w-4 h-4 text-orange-600" />}>
          <DataTable
            data={filtered}
            keyField="id"
            columns={[
              { key: 'id', label: 'ID', render: (o) => <span className="font-mono text-xs text-gray-500">{o.id}</span> },
              { key: 'title', label: 'Work Order', render: (o) => <span className="font-semibold text-gray-900">{o.title}</span> },
              { key: 'equipment', label: 'Equipment', render: (o) => <span className="font-mono text-xs">{o.equipment}</span> },
              { key: 'createdAt', label: 'Created' },
              { key: 'status', label: 'Status', render: (o) => <StatusBadge status={o.status} /> },
            ]}
            actions={(o) => (
              <div className="flex flex-wrap gap-1 justify-end items-center">
                {o.status === 'open' && (
                  <Button variant="ghost" size="sm" onClick={() => startWork(o.id)}>
                    <Play className="w-3.5 h-3.5" /> Start
                  </Button>
                )}
                {o.status === 'in-progress' && (
                  <Button variant="ghost" size="sm" onClick={() => completeWork(o.id)}>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Complete
                  </Button>
                )}
                <TableActions onEdit={() => openEdit(o)} onDelete={() => requestDelete(o.id, o.title)} />
              </div>
            )}
          />
        </SectionCard>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Work Order' : 'New Work Order'}
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Task Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Replace RAM module on SRV-003"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Select
              label="Equipment"
              value={form.equipment}
              onChange={(e) => setForm({ ...form, equipment: e.target.value })}
              options={[{ value: '', label: 'Select equipment' }, ...equipmentOptions]}
            />
            <Select
              label="Assigned Technician"
              value={form.technician}
              onChange={(e) => setForm({ ...form, technician: e.target.value })}
              options={technicians.map((t) => ({ value: t.name, label: t.name }))}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Input
              label="Created Date"
              type="date"
              value={form.createdAt}
              onChange={(e) => setForm({ ...form, createdAt: e.target.value })}
            />
            <Select
              label="Status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as WorkOrder['status'] })}
              options={[
                { value: 'open', label: 'Open' },
                { value: 'in-progress', label: 'In Progress' },
                { value: 'completed', label: 'Completed' },
              ]}
            />
          </div>
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)} className="w-full sm:w-auto">Cancel</Button>
            <Button onClick={handleSave} className="w-full sm:w-auto">
              <Wrench className="w-4 h-4" /> {editingId ? 'Save Changes' : 'Create Order'}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title="Delete Work Order"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  )
}
