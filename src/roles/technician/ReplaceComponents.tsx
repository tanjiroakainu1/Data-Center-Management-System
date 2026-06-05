import { useState, useMemo } from 'react'
import { Plus, RefreshCw, Cpu, CheckCircle, Package, Wrench } from 'lucide-react'
import {
  PageHeader, SectionCard, DataTable, StatusBadge, Button, Modal, Input, Select,
  Toast, TableActions, ConfirmDialog, StatCard, SearchInput,
} from '../../components/ui'
import {
  getComponentReplacements, addComponentReplacement, updateComponentReplacement, deleteComponentReplacement,
  getServers, getCoolingUnits, getNetworkDevices,
} from '../../data/dataStore'
import type { ComponentReplacement } from '../../types'

const COMPONENT_TYPES = [
  'HDD', 'SSD', 'RAM', 'PSU', 'CPU', 'NIC', 'Fan', 'Motherboard', 'RAID Controller', 'Other',
]

export default function ReplaceComponents() {
  const [replacements, setReplacementsState] = useState(getComponentReplacements)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; label: string } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [form, setForm] = useState({
    equipment: '', component: 'HDD', oldSerial: '', newSerial: '', date: '', status: 'completed',
  })

  const equipmentOptions = useMemo(() => {
    const servers = getServers().map((s) => ({ value: s.id, label: `${s.id} — ${s.name}` }))
    const cooling = getCoolingUnits().map((c) => ({ value: c.name, label: c.name }))
    const network = getNetworkDevices().map((d) => ({ value: d.name, label: d.name }))
    return [...servers, ...cooling, ...network]
  }, [])

  const refresh = () => setReplacementsState(getComponentReplacements())

  const filtered = useMemo(() => replacements.filter((r) => {
    const q = search.toLowerCase()
    return !q || r.equipment.toLowerCase().includes(q) || r.component.toLowerCase().includes(q)
      || r.oldSerial.toLowerCase().includes(q) || r.newSerial.toLowerCase().includes(q)
  }), [replacements, search])

  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0]
    const thisMonth = today.slice(0, 7)
    return {
      total: replacements.length,
      completed: replacements.filter((r) => r.status === 'completed').length,
      thisMonth: replacements.filter((r) => r.date.startsWith(thisMonth)).length,
      uniqueEquipment: new Set(replacements.map((r) => r.equipment)).size,
    }
  }, [replacements])

  const openCreate = () => {
    setEditingId(null)
    setForm({
      equipment: equipmentOptions[0]?.value || '',
      component: 'HDD',
      oldSerial: '',
      newSerial: '',
      date: new Date().toISOString().split('T')[0],
      status: 'completed',
    })
    setModalOpen(true)
  }

  const openEdit = (r: ComponentReplacement) => {
    setEditingId(r.id)
    setForm({
      equipment: r.equipment,
      component: COMPONENT_TYPES.includes(r.component) ? r.component : 'Other',
      oldSerial: r.oldSerial,
      newSerial: r.newSerial,
      date: r.date,
      status: r.status,
    })
    setModalOpen(true)
  }

  const requestDelete = (id: string, label: string) => {
    setDeleteTarget({ id, label })
    setConfirmOpen(true)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteComponentReplacement(deleteTarget.id)
    refresh()
    setToast({ message: 'Replacement record deleted', type: 'success' })
    setDeleteTarget(null)
  }

  const handleSave = () => {
    if (!form.equipment || !form.component) return
    const data = {
      equipment: form.equipment,
      component: form.component,
      oldSerial: form.oldSerial,
      newSerial: form.newSerial,
      date: form.date || new Date().toISOString().split('T')[0],
      status: form.status,
    }
    if (editingId) {
      updateComponentReplacement(editingId, data)
      setToast({ message: 'Replacement record updated', type: 'success' })
    } else {
      addComponentReplacement(data)
      setToast({ message: 'Component replacement recorded', type: 'success' })
    }
    refresh()
    setModalOpen(false)
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="Replace Components"
        description="Track, record, and manage hardware component replacements across equipment"
        actions={<Button onClick={openCreate}><Plus className="w-4 h-4" /> New Replacement</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Total Replacements" value={stats.total} icon={<RefreshCw className="w-5 h-5" />} color="orange" />
        <StatCard title="Completed" value={stats.completed} icon={<CheckCircle className="w-5 h-5" />} color="green" />
        <StatCard title="This Month" value={stats.thisMonth} icon={<Package className="w-5 h-5" />} color="blue" />
        <StatCard title="Equipment Served" value={stats.uniqueEquipment} icon={<Wrench className="w-5 h-5" />} color="purple" />
      </div>

      <div className="mb-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search equipment, component, or serial numbers…"
        />
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3 mb-6">
        {filtered.length === 0 ? (
          <div className="panel-card p-8 text-center text-sm text-gray-400">No replacement records found</div>
        ) : filtered.map((r) => (
          <div key={r.id} className="panel-card p-4 ring-1 ring-orange-100/80">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-gray-900 text-sm">{r.component}</p>
                <p className="text-xs text-gray-500 font-mono mt-0.5">{r.equipment}</p>
              </div>
              <StatusBadge status={r.status === 'completed' ? 'completed' : r.status} />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
              <div className="panel-card p-2 bg-gray-50/80">
                <p className="text-gray-400 font-semibold uppercase text-[10px]">Old Serial</p>
                <p className="font-mono text-gray-700 truncate mt-0.5">{r.oldSerial || '—'}</p>
              </div>
              <div className="panel-card p-2 bg-emerald-50/50">
                <p className="text-emerald-600 font-semibold uppercase text-[10px]">New Serial</p>
                <p className="font-mono text-gray-700 truncate mt-0.5">{r.newSerial || '—'}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 mb-3">{r.date}</p>
            <div className="flex gap-2 pt-3 border-t border-gray-100">
              <Button variant="secondary" size="sm" className="flex-1" onClick={() => openEdit(r)}>Edit</Button>
              <Button variant="ghost" size="sm" className="flex-1 text-red-600" onClick={() => requestDelete(r.id, `${r.component} @ ${r.equipment}`)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <SectionCard title={`Replacement History (${filtered.length})`} icon={<Cpu className="w-4 h-4 text-orange-600" />}>
          <DataTable
            data={filtered}
            keyField="id"
            columns={[
              { key: 'id', label: 'ID', render: (r) => <span className="font-mono text-xs text-gray-500">{r.id}</span> },
              { key: 'equipment', label: 'Equipment', render: (r) => <span className="font-semibold text-gray-900">{r.equipment}</span> },
              { key: 'component', label: 'Component', render: (r) => (
                <span className="inline-flex items-center gap-1.5 text-sm">
                  <Cpu className="w-3.5 h-3.5 text-orange-500" /> {r.component}
                </span>
              )},
              { key: 'oldSerial', label: 'Old Serial', render: (r) => <span className="font-mono text-xs text-gray-600">{r.oldSerial}</span> },
              { key: 'newSerial', label: 'New Serial', render: (r) => <span className="font-mono text-xs text-emerald-700">{r.newSerial}</span> },
              { key: 'date', label: 'Date' },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status === 'completed' ? 'completed' : r.status} /> },
            ]}
            actions={(r) => (
              <TableActions
                onEdit={() => openEdit(r)}
                onDelete={() => requestDelete(r.id, `${r.component} @ ${r.equipment}`)}
              />
            )}
          />
        </SectionCard>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Component Replacement' : 'Record Component Replacement'}
        size="lg"
      >
        <div className="space-y-4">
          <Select
            label="Equipment"
            value={form.equipment}
            onChange={(e) => setForm({ ...form, equipment: e.target.value })}
            options={[{ value: '', label: 'Select equipment' }, ...equipmentOptions]}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Select
              label="Component Type"
              value={form.component}
              onChange={(e) => setForm({ ...form, component: e.target.value })}
              options={COMPONENT_TYPES.map((c) => ({ value: c, label: c }))}
            />
            <Input
              label="Replacement Date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Input
              label="Old Serial Number"
              value={form.oldSerial}
              onChange={(e) => setForm({ ...form, oldSerial: e.target.value })}
              placeholder="SN-OLD-XXXX"
            />
            <Input
              label="New Serial Number"
              value={form.newSerial}
              onChange={(e) => setForm({ ...form, newSerial: e.target.value })}
              placeholder="SN-NEW-XXXX"
            />
          </div>
          {editingId && (
            <Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} options={[
              { value: 'completed', label: 'Completed' },
              { value: 'pending', label: 'Pending' },
              { value: 'in-progress', label: 'In Progress' },
            ]} />
          )}
          {(form.oldSerial || form.newSerial) && (
            <div className="panel-card p-4 bg-gradient-to-r from-orange-50/80 to-emerald-50/80">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Replacement Preview</p>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex-1 min-w-[120px] text-center p-2 rounded-xl bg-white/80 ring-1 ring-gray-100">
                  <p className="text-[10px] text-gray-400 uppercase font-semibold">Removed</p>
                  <p className="font-mono text-sm text-red-600 mt-1 truncate">{form.oldSerial || '—'}</p>
                </div>
                <RefreshCw className="w-5 h-5 text-orange-500 shrink-0" />
                <div className="flex-1 min-w-[120px] text-center p-2 rounded-xl bg-white/80 ring-1 ring-emerald-100">
                  <p className="text-[10px] text-emerald-600 uppercase font-semibold">Installed</p>
                  <p className="font-mono text-sm text-emerald-700 mt-1 truncate">{form.newSerial || '—'}</p>
                </div>
              </div>
            </div>
          )}
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)} className="w-full sm:w-auto">Cancel</Button>
            <Button onClick={handleSave} className="w-full sm:w-auto">
              <RefreshCw className="w-4 h-4" /> {editingId ? 'Save Changes' : 'Record'}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title="Delete Replacement Record"
        message={`Are you sure you want to delete "${deleteTarget?.label}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  )
}
