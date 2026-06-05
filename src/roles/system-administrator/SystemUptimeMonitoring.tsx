import { useState, useMemo } from 'react'
import { Plus, Clock, Server, Network, HardDrive, TrendingUp } from 'lucide-react'
import {
  PageHeader, SectionCard, DataTable, StatCard, ProgressBar, Button, Modal, Input, Select,
  Toast, TableActions, ConfirmDialog, SearchInput, StatusBadge,
} from '../../components/ui'
import {
  getServers, getNetworkDevices, getStorageResources, getUptimeRecords,
  addUptimeRecord, updateUptimeRecord, deleteUptimeRecord,
} from '../../data/dataStore'
import type { UptimeRecord } from '../../types'

function uptimeColor(pct: number): 'green' | 'orange' | 'red' {
  if (pct >= 99.9) return 'green'
  if (pct >= 99) return 'orange'
  return 'red'
}

function uptimeStatus(pct: number): string {
  if (pct >= 99.9) return 'healthy'
  if (pct >= 99) return 'warning'
  return 'critical'
}

export default function SystemUptimeMonitoring() {
  const [records, setRecordsState] = useState(getUptimeRecords)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [form, setForm] = useState({ name: '', uptime: '99.99', lastDowntime: '' })

  const servers = getServers()
  const networkDevices = getNetworkDevices()
  const storageResources = getStorageResources()

  const systemOptions = useMemo(() => {
    const names = new Set<string>()
    servers.forEach((s) => names.add(s.name))
    networkDevices.forEach((d) => names.add(d.name))
    storageResources.forEach((s) => names.add(s.name))
    records.forEach((r) => names.add(r.name))
    return Array.from(names).sort().map((n) => ({ value: n, label: n }))
  }, [records, servers, networkDevices, storageResources])

  const refresh = () => setRecordsState(getUptimeRecords())

  const filtered = useMemo(() => records.filter((r) =>
    !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.id.toLowerCase().includes(search.toLowerCase()),
  ), [records, search])

  const overallUptime = records.length
    ? (records.reduce((a, r) => a + r.uptime, 0) / records.length).toFixed(2)
    : '—'
  const slaMet = records.filter((r) => r.uptime >= 99.9).length
  const belowSla = records.filter((r) => r.uptime < 99.9).length

  const openCreate = () => {
    setEditingId(null)
    setForm({
      name: systemOptions[0]?.value || '',
      uptime: '99.99',
      lastDowntime: new Date().toISOString().split('T')[0],
    })
    setModalOpen(true)
  }

  const openEdit = (r: UptimeRecord) => {
    setEditingId(r.id)
    setForm({ name: r.name, uptime: String(r.uptime), lastDowntime: r.lastDowntime })
    setModalOpen(true)
  }

  const requestDelete = (id: string, name: string) => {
    setDeleteTarget({ id, name })
    setConfirmOpen(true)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteUptimeRecord(deleteTarget.id)
    refresh()
    setToast({ message: 'Uptime record deleted successfully', type: 'success' })
    setDeleteTarget(null)
  }

  const handleSave = () => {
    if (!form.name) return
    const data = {
      name: form.name,
      uptime: Math.min(100, Math.max(0, Number(form.uptime) || 0)),
      lastDowntime: form.lastDowntime || new Date().toISOString().split('T')[0],
    }
    if (editingId) {
      updateUptimeRecord(editingId, data)
      setToast({ message: 'Uptime record updated successfully', type: 'success' })
    } else {
      addUptimeRecord(data)
      setToast({ message: 'Uptime record added successfully', type: 'success' })
    }
    refresh()
    setModalOpen(false)
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="System Uptime"
        description="Monitor and manage uptime SLA records across all infrastructure systems"
        actions={<Button onClick={openCreate}><Plus className="w-4 h-4" /> Add Record</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard
          title="Overall Uptime"
          value={`${overallUptime}%`}
          icon={<Clock className="w-5 h-5" />}
          color="green"
          trend={{ value: `${records.length} systems tracked`, positive: true }}
        />
        <StatCard title="SLA Met (≥99.9%)" value={slaMet} icon={<TrendingUp className="w-5 h-5" />} color="blue" />
        <StatCard title="Below SLA" value={belowSla} icon={<Clock className="w-5 h-5" />} color={belowSla > 0 ? 'red' : 'green'} />
        <StatCard
          title="Infra Online"
          value={`${servers.filter((s) => s.status === 'online').length}/${servers.length}`}
          subtitle={`Net ${networkDevices.filter((d) => d.status === 'online').length}/${networkDevices.length}`}
          icon={<Server className="w-5 h-5" />}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="panel-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 ring-1 ring-emerald-100 flex items-center justify-center shrink-0">
            <Server className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Servers Online</p>
            <p className="text-lg font-bold text-gray-900">{servers.filter((s) => s.status === 'online').length}/{servers.length}</p>
          </div>
        </div>
        <div className="panel-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 ring-1 ring-purple-100 flex items-center justify-center shrink-0">
            <Network className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Network Online</p>
            <p className="text-lg font-bold text-gray-900">{networkDevices.filter((d) => d.status === 'online').length}/{networkDevices.length}</p>
          </div>
        </div>
        <div className="panel-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-50 ring-1 ring-orange-100 flex items-center justify-center shrink-0">
            <HardDrive className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Storage Healthy</p>
            <p className="text-lg font-bold text-gray-900">{storageResources.filter((s) => s.status === 'healthy').length}/{storageResources.length}</p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search systems by name or ID…" />
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3 mb-6">
        {filtered.length === 0 ? (
          <div className="panel-card p-8 text-center text-sm text-gray-400">No uptime records found</div>
        ) : filtered.map((item) => (
          <div key={item.id} className="panel-card p-4">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-gray-900 text-sm">{item.name}</p>
                <p className="text-xs text-gray-400 font-mono mt-0.5">{item.id}</p>
              </div>
              <div className="text-right shrink-0">
                <p className={`text-lg font-extrabold ${item.uptime >= 99.9 ? 'text-emerald-600' : item.uptime >= 99 ? 'text-amber-600' : 'text-red-600'}`}>
                  {item.uptime}%
                </p>
                <StatusBadge status={uptimeStatus(item.uptime)} />
              </div>
            </div>
            <ProgressBar value={item.uptime} color={uptimeColor(item.uptime)} />
            <p className="text-xs text-gray-400 mt-2">Last downtime: {item.lastDowntime}</p>
            <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
              <Button variant="secondary" size="sm" className="flex-1" onClick={() => openEdit(item)}>Edit</Button>
              <Button variant="ghost" size="sm" className="flex-1 text-red-600" onClick={() => requestDelete(item.id, item.name)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <SectionCard title={`Uptime Records (${filtered.length})`} icon={<Clock className="w-4 h-4 text-emerald-600" />}>
          <DataTable
            data={filtered}
            keyField="id"
            columns={[
              { key: 'id', label: 'ID', render: (r) => <span className="font-mono text-xs text-gray-500">{r.id}</span> },
              { key: 'name', label: 'System', render: (r) => <span className="font-semibold text-gray-900">{r.name}</span> },
              { key: 'uptime', label: 'Uptime', render: (r) => (
                <div className="flex items-center gap-2 min-w-[120px]">
                  <ProgressBar value={r.uptime} color={uptimeColor(r.uptime)} />
                  <span className={`text-xs font-bold ${r.uptime >= 99.9 ? 'text-emerald-600' : r.uptime >= 99 ? 'text-amber-600' : 'text-red-600'}`}>
                    {r.uptime}%
                  </span>
                </div>
              )},
              { key: 'sla', label: 'SLA', render: (r) => <StatusBadge status={uptimeStatus(r.uptime)} /> },
              { key: 'lastDowntime', label: 'Last Downtime', render: (r) => <span className="text-xs text-gray-500">{r.lastDowntime}</span> },
            ]}
            actions={(r) => (
              <TableActions onEdit={() => openEdit(r)} onDelete={() => requestDelete(r.id, r.name)} />
            )}
          />
        </SectionCard>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Uptime Record' : 'Add Uptime Record'}
        size="md"
      >
        <div className="space-y-4">
          <Select
            label="System Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            options={[{ value: '', label: 'Select system' }, ...systemOptions]}
          />
          <Input
            label="Or enter custom name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Custom system name"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <Input
              label="Uptime (%)"
              type="number"
              min={0}
              max={100}
              step="0.01"
              value={form.uptime}
              onChange={(e) => setForm({ ...form, uptime: e.target.value })}
            />
            <Input
              label="Last Downtime"
              type="date"
              value={form.lastDowntime}
              onChange={(e) => setForm({ ...form, lastDowntime: e.target.value })}
            />
          </div>
          {form.uptime && (
            <div className="panel-card p-3 bg-gray-50/80">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">SLA Preview</p>
              <ProgressBar value={Math.min(Number(form.uptime), 100)} color={uptimeColor(Number(form.uptime))} />
              <div className="flex justify-between items-center mt-2">
                <StatusBadge status={uptimeStatus(Number(form.uptime))} />
                <span className="text-xs text-gray-500">{Number(form.uptime).toFixed(2)}% uptime</span>
              </div>
            </div>
          )}
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)} className="w-full sm:w-auto">Cancel</Button>
            <Button onClick={handleSave} className="w-full sm:w-auto">
              <Clock className="w-4 h-4" /> {editingId ? 'Save Changes' : 'Add Record'}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title="Delete Uptime Record"
        message={`Are you sure you want to delete the uptime record for "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />
    </div>
  )
}
