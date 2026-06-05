import { useState, useMemo } from 'react'
import { Plus, Calendar, Wrench, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import {
  PageHeader, SectionCard, DataTable, StatusBadge, Button, Modal, Input, Select,
  Toast, TableActions, ConfirmDialog, StatCard, SearchInput,
} from '../../components/ui'
import {
  getMaintenanceTasks, addMaintenanceTask, updateMaintenanceTask, deleteMaintenanceTask,
  getServers, getNetworkDevices, getCoolingUnits,
} from '../../data/dataStore'
import { getPublicUsers } from '../../data/userStore'
import type { MaintenanceTask } from '../../types'

type StatusFilter = 'all' | MaintenanceTask['status']

const priorityColors: Record<string, string> = {
  critical: 'ring-red-200/80 bg-red-50/50',
  high: 'ring-orange-200/80 bg-orange-50/50',
  medium: 'ring-amber-200/80 bg-amber-50/50',
  low: 'ring-gray-200/80 bg-gray-50/50',
}

export default function ScheduleMaintenance() {
  const [tasks, setTasksState] = useState(getMaintenanceTasks)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [form, setForm] = useState({
    title: '', equipment: '', assignedTo: '', priority: 'medium', scheduledDate: '', status: 'pending',
  })

  const users = getPublicUsers()
  const equipmentOptions = useMemo(() => {
    const servers = getServers().map((s) => ({ value: s.id, label: `${s.name} (${s.id})` }))
    const network = getNetworkDevices().map((d) => ({ value: d.name, label: d.name }))
    const cooling = getCoolingUnits().map((c) => ({ value: c.name, label: c.name }))
    return [...servers, ...network, ...cooling]
  }, [])

  const refresh = () => setTasksState(getMaintenanceTasks())

  const filtered = useMemo(() => tasks.filter((t) => {
    const q = search.toLowerCase()
    const matchesSearch = !q || t.title.toLowerCase().includes(q) || t.equipment.toLowerCase().includes(q) || t.assignedTo.toLowerCase().includes(q)
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter
    return matchesSearch && matchesStatus
  }), [tasks, search, statusFilter])

  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed' || t.status === 'approved').length,
  }), [tasks])

  const openCreate = () => {
    setEditingId(null)
    setForm({
      title: '', equipment: equipmentOptions[0]?.value || '', assignedTo: users[0]?.name || '',
      priority: 'medium', scheduledDate: new Date().toISOString().split('T')[0], status: 'pending',
    })
    setModalOpen(true)
  }

  const openEdit = (t: MaintenanceTask) => {
    setEditingId(t.id)
    setForm({
      title: t.title, equipment: t.equipment, assignedTo: t.assignedTo,
      priority: t.priority, scheduledDate: t.scheduledDate, status: t.status,
    })
    setModalOpen(true)
  }

  const requestDelete = (id: string, title: string) => {
    setDeleteTarget({ id, title })
    setConfirmOpen(true)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteMaintenanceTask(deleteTarget.id)
    refresh()
    setToast({ message: 'Maintenance task deleted', type: 'success' })
    setDeleteTarget(null)
  }

  const handleSave = () => {
    if (!form.title || !form.equipment) return
    const data = {
      title: form.title,
      equipment: form.equipment,
      assignedTo: form.assignedTo,
      priority: form.priority as MaintenanceTask['priority'],
      scheduledDate: form.scheduledDate || new Date().toISOString().split('T')[0],
      status: form.status as MaintenanceTask['status'],
    }
    if (editingId) {
      updateMaintenanceTask(editingId, data)
      setToast({ message: 'Maintenance task updated', type: 'success' })
    } else {
      addMaintenanceTask(data)
      setToast({ message: 'Maintenance scheduled successfully', type: 'success' })
    }
    refresh()
    setModalOpen(false)
  }

  const statusFilters: { key: StatusFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: tasks.length },
    { key: 'pending', label: 'Pending', count: stats.pending },
    { key: 'in-progress', label: 'In Progress', count: stats.inProgress },
    { key: 'approved', label: 'Approved', count: tasks.filter((t) => t.status === 'approved').length },
    { key: 'completed', label: 'Completed', count: tasks.filter((t) => t.status === 'completed').length },
  ]

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="Schedule Maintenance"
        description="Plan, assign, and track system maintenance tasks across the data center"
        actions={<Button onClick={openCreate}><Plus className="w-4 h-4" /> Schedule Task</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Total Tasks" value={stats.total} icon={<Wrench className="w-5 h-5" />} color="blue" />
        <StatCard title="Pending" value={stats.pending} icon={<Clock className="w-5 h-5" />} color="orange" />
        <StatCard title="In Progress" value={stats.inProgress} icon={<AlertTriangle className="w-5 h-5" />} color="purple" />
        <StatCard title="Completed" value={stats.completed} icon={<CheckCircle className="w-5 h-5" />} color="green" />
      </div>

      <div className="mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search tasks, equipment, or assignee…" />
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

      {/* Mobile card view */}
      <div className="md:hidden space-y-3 mb-6">
        {filtered.length === 0 ? (
          <div className="panel-card p-8 text-center text-sm text-gray-400">No maintenance tasks found</div>
        ) : filtered.map((t) => (
          <div key={t.id} className={`panel-card p-4 ring-1 ${priorityColors[t.priority] || priorityColors.low}`}>
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-gray-900 text-sm leading-snug">{t.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 font-mono">{t.equipment}</p>
              </div>
              <StatusBadge status={t.status} />
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              <StatusBadge status={t.priority} />
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {t.scheduledDate}
              </span>
            </div>
            <p className="text-xs text-gray-600 mb-3">Assigned to <span className="font-semibold">{t.assignedTo}</span></p>
            <div className="flex gap-2 pt-3 border-t border-gray-100">
              <Button variant="secondary" size="sm" className="flex-1" onClick={() => openEdit(t)}>Edit</Button>
              <Button variant="ghost" size="sm" className="flex-1 text-red-600" onClick={() => requestDelete(t.id, t.title)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <SectionCard title={`Maintenance Tasks (${filtered.length})`} icon={<Calendar className="w-4 h-4 text-emerald-600" />}>
          <DataTable
            data={filtered}
            keyField="id"
            columns={[
              { key: 'title', label: 'Task', render: (t) => <span className="font-semibold text-gray-900">{t.title}</span> },
              { key: 'equipment', label: 'Equipment', render: (t) => <span className="font-mono text-xs">{t.equipment}</span> },
              { key: 'assignedTo', label: 'Assigned To' },
              { key: 'priority', label: 'Priority', render: (t) => <StatusBadge status={t.priority} /> },
              { key: 'scheduledDate', label: 'Date', render: (t) => (
                <span className="text-xs font-medium text-gray-600 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" /> {t.scheduledDate}
                </span>
              )},
              { key: 'status', label: 'Status', render: (t) => <StatusBadge status={t.status} /> },
            ]}
            actions={(t) => (
              <TableActions onEdit={() => openEdit(t)} onDelete={() => requestDelete(t.id, t.title)} />
            )}
          />
        </SectionCard>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Maintenance Task' : 'Schedule Maintenance'}
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Task Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Replace failed HDD"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Select
              label="Equipment"
              value={form.equipment}
              onChange={(e) => setForm({ ...form, equipment: e.target.value })}
              options={[
                { value: '', label: 'Select equipment' },
                ...equipmentOptions,
              ]}
            />
            <Select
              label="Assigned To"
              value={form.assignedTo}
              onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
              options={users.map((u) => ({ value: u.name, label: u.name }))}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <Select label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} options={[
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' },
              { value: 'critical', label: 'Critical' },
            ]} />
            <Input label="Scheduled Date" type="date" value={form.scheduledDate} onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })} />
            {editingId && (
              <Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} options={[
                { value: 'pending', label: 'Pending' },
                { value: 'in-progress', label: 'In Progress' },
                { value: 'approved', label: 'Approved' },
                { value: 'completed', label: 'Completed' },
              ]} />
            )}
          </div>
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)} className="w-full sm:w-auto">Cancel</Button>
            <Button onClick={handleSave} className="w-full sm:w-auto">
              <Calendar className="w-4 h-4" /> {editingId ? 'Save Changes' : 'Schedule'}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title="Delete Maintenance Task"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  )
}
