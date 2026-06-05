import { useState } from 'react'
import { Plus, Zap, Thermometer, Droplets, Wind } from 'lucide-react'
import {
  PageHeader, StatCard, ProgressBar, Button, Toast, SectionCard, DataTable,
  StatusBadge, Modal, Input, Select, TableActions, ConfirmDialog,
} from '../../components/ui'
import {
  getPowerMetrics, getEnvironmentalMetrics, getPowerUnits, getCoolingUnits,
  addPowerUnit, updatePowerUnit, deletePowerUnit,
  addCoolingUnit, updateCoolingUnit, deleteCoolingUnit,
} from '../../data/dataStore'
import type { PowerUnit, CoolingUnit } from '../../types'

type Tab = 'power' | 'cooling'
type ModalMode = 'power' | 'cooling'

const powerStatusMap: Record<PowerUnit['status'], string> = {
  online: 'online', offline: 'offline', standby: 'pending', maintenance: 'maintenance',
}

const coolingStatusMap: Record<CoolingUnit['status'], string> = {
  running: 'online', standby: 'pending', maintenance: 'maintenance', offline: 'offline',
}

export default function PowerCoolingSystems() {
  const [powerUnits, setPowerUnitsState] = useState(getPowerUnits)
  const [coolingUnits, setCoolingUnitsState] = useState(getCoolingUnits)
  const [powerMetrics, setPowerMetricsState] = useState(getPowerMetrics)
  const [environmentalMetrics, setEnvironmentalMetricsState] = useState(getEnvironmentalMetrics)

  const [tab, setTab] = useState<Tab>('power')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [modalMode, setModalMode] = useState<ModalMode>('power')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{ type: Tab; id: string; name: string } | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const [powerForm, setPowerForm] = useState({
    name: '', type: 'UPS', location: '', capacity: '1000', load: '0', status: 'online',
  })
  const [coolingForm, setCoolingForm] = useState({
    name: '', type: 'CRAC', location: '', capacity: '250', load: '0', temperature: '22', status: 'running',
  })

  const refresh = () => {
    setPowerUnitsState(getPowerUnits())
    setCoolingUnitsState(getCoolingUnits())
    setPowerMetricsState(getPowerMetrics())
    setEnvironmentalMetricsState(getEnvironmentalMetrics())
  }

  const powerPct = powerMetrics.upsCapacity
    ? Math.round((powerMetrics.totalConsumption / powerMetrics.upsCapacity) * 100)
    : 0

  const openAddPower = () => {
    setModalMode('power')
    setEditingId(null)
    setPowerForm({ name: '', type: 'UPS', location: '', capacity: '1000', load: '0', status: 'online' })
    setModalOpen(true)
  }

  const openAddCooling = () => {
    setModalMode('cooling')
    setEditingId(null)
    setCoolingForm({ name: '', type: 'CRAC', location: '', capacity: '250', load: '0', temperature: '22', status: 'running' })
    setModalOpen(true)
  }

  const openEditPower = (u: PowerUnit) => {
    setModalMode('power')
    setEditingId(u.id)
    setPowerForm({
      name: u.name, type: u.type, location: u.location,
      capacity: String(u.capacity), load: String(u.load), status: u.status,
    })
    setModalOpen(true)
  }

  const openEditCooling = (u: CoolingUnit) => {
    setModalMode('cooling')
    setEditingId(u.id)
    setCoolingForm({
      name: u.name, type: u.type, location: u.location,
      capacity: String(u.capacity), load: String(u.load),
      temperature: String(u.temperature), status: u.status,
    })
    setModalOpen(true)
  }

  const requestDelete = (type: Tab, id: string, name: string) => {
    setDeleteTarget({ type, id, name })
    setConfirmOpen(true)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    if (deleteTarget.type === 'power') {
      deletePowerUnit(deleteTarget.id)
      setToast({ message: 'Power unit deleted successfully', type: 'success' })
    } else {
      deleteCoolingUnit(deleteTarget.id)
      setToast({ message: 'Cooling unit deleted successfully', type: 'success' })
    }
    refresh()
    setDeleteTarget(null)
  }

  const handleSave = () => {
    if (modalMode === 'power') {
      if (!powerForm.name || !powerForm.location) return
      const data = {
        name: powerForm.name,
        type: powerForm.type as PowerUnit['type'],
        location: powerForm.location,
        capacity: Number(powerForm.capacity),
        load: Number(powerForm.load),
        status: powerForm.status as PowerUnit['status'],
      }
      if (editingId) {
        updatePowerUnit(editingId, data)
        setToast({ message: 'Power unit updated successfully', type: 'success' })
      } else {
        addPowerUnit(data)
        setToast({ message: 'Power unit added successfully', type: 'success' })
      }
    } else {
      if (!coolingForm.name || !coolingForm.location) return
      const data = {
        name: coolingForm.name,
        type: coolingForm.type as CoolingUnit['type'],
        location: coolingForm.location,
        capacity: Number(coolingForm.capacity),
        load: Number(coolingForm.load),
        temperature: Number(coolingForm.temperature),
        status: coolingForm.status as CoolingUnit['status'],
      }
      if (editingId) {
        updateCoolingUnit(editingId, data)
        setToast({ message: 'Cooling unit updated successfully', type: 'success' })
      } else {
        addCoolingUnit(data)
        setToast({ message: 'Cooling unit added successfully', type: 'success' })
      }
    }
    refresh()
    setModalOpen(false)
  }

  const runDiagnostics = () => {
    refresh()
    setToast({ message: 'Power & cooling diagnostics completed — all systems synced', type: 'success' })
  }

  const onlinePower = powerUnits.filter((u) => u.status === 'online').length
  const runningCooling = coolingUnits.filter((u) => u.status === 'running').length

  const modalTitle = modalMode === 'power'
    ? (editingId ? 'Edit Power Unit' : 'Add Power Unit')
    : (editingId ? 'Edit Cooling Unit' : 'Add Cooling Unit')

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="Power & Cooling"
        description="Manage power and cooling infrastructure across the data center"
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={runDiagnostics}>Run Diagnostics</Button>
            {tab === 'power'
              ? <Button onClick={openAddPower}><Plus className="w-4 h-4" /> Add Power Unit</Button>
              : <Button onClick={openAddCooling}><Plus className="w-4 h-4" /> Add Cooling Unit</Button>}
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Power Consumption" value={`${powerMetrics.totalConsumption} kW`} subtitle={`${powerPct}% of UPS capacity`} icon={<Zap className="w-5 h-5" />} color="orange" />
        <StatCard title="Generator" value={powerMetrics.generatorStatus} subtitle={`PUE ${powerMetrics.pue}`} icon={<Zap className="w-5 h-5" />} color="blue" />
        <StatCard title="Avg Temperature" value={`${environmentalMetrics.temperature}°C`} subtitle={`${runningCooling} units running`} icon={<Thermometer className="w-5 h-5" />} color="green" />
        <StatCard title="Humidity / Alerts" value={`${environmentalMetrics.humidity}%`} subtitle={`${environmentalMetrics.activeAlerts} alerts`} icon={<Droplets className="w-5 h-5" />} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
        <div className="panel-card p-5 sm:p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-orange-500" /> Power Overview
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1.5 font-medium">
                <span className="text-gray-600">Total Load</span>
                <span>{powerPct}% · {powerMetrics.totalConsumption} kW</span>
              </div>
              <ProgressBar value={powerPct} color={powerPct > 80 ? 'red' : 'orange'} />
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500">UPS Capacity</span>
              <span className="text-sm font-semibold">{powerMetrics.upsCapacity} kW</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500">Cooling Load</span>
              <span className="text-sm font-semibold">{powerMetrics.coolingLoad} kW</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-sm text-gray-500">Active Power Units</span>
              <span className="text-sm font-semibold text-emerald-600">{onlinePower} online</span>
            </div>
          </div>
        </div>
        <div className="panel-card p-5 sm:p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Wind className="w-4 h-4 text-cyan-500" /> Cooling Overview
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500">Running Units</span>
              <span className="text-sm font-semibold">{runningCooling} / {coolingUnits.length}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500">Avg Temperature</span>
              <span className="text-sm font-semibold">{environmentalMetrics.temperature}°C</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500">Humidity Level</span>
              <span className="text-sm font-semibold">{environmentalMetrics.humidity}%</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-sm text-gray-500">Environmental Alerts</span>
              <span className={`text-sm font-semibold ${environmentalMetrics.activeAlerts > 0 ? 'text-orange-600' : 'text-emerald-600'}`}>
                {environmentalMetrics.activeAlerts}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        <Button variant={tab === 'power' ? 'primary' : 'secondary'} size="sm" onClick={() => setTab('power')}>
          <Zap className="w-3.5 h-3.5" /> Power Units ({powerUnits.length})
        </Button>
        <Button variant={tab === 'cooling' ? 'primary' : 'secondary'} size="sm" onClick={() => setTab('cooling')}>
          <Thermometer className="w-3.5 h-3.5" /> Cooling Units ({coolingUnits.length})
        </Button>
      </div>

      {tab === 'power' ? (
        <SectionCard title={`Power Units (${powerUnits.length})`} icon={<Zap className="w-4 h-4 text-orange-600" />}>
          <DataTable
            data={powerUnits}
            keyField="id"
            columns={[
              { key: 'id', label: 'ID', render: (u) => <span className="font-mono text-xs text-gray-500">{u.id}</span> },
              { key: 'name', label: 'Name', render: (u) => <span className="font-semibold text-gray-900">{u.name}</span> },
              { key: 'type', label: 'Type' },
              { key: 'location', label: 'Location' },
              { key: 'load', label: 'Load', render: (u) => (
                <div className="flex items-center gap-2 min-w-[100px]">
                  <ProgressBar value={u.capacity ? Math.round((u.load / u.capacity) * 100) : 0} color="orange" />
                  <span className="text-xs text-gray-500">{u.load}/{u.capacity} kW</span>
                </div>
              )},
              { key: 'status', label: 'Status', render: (u) => <StatusBadge status={powerStatusMap[u.status]} /> },
            ]}
            actions={(u) => (
              <TableActions
                onEdit={() => openEditPower(u)}
                onDelete={() => requestDelete('power', u.id, u.name)}
              />
            )}
          />
        </SectionCard>
      ) : (
        <SectionCard title={`Cooling Units (${coolingUnits.length})`} icon={<Thermometer className="w-4 h-4 text-cyan-600" />}>
          <DataTable
            data={coolingUnits}
            keyField="id"
            columns={[
              { key: 'id', label: 'ID', render: (u) => <span className="font-mono text-xs text-gray-500">{u.id}</span> },
              { key: 'name', label: 'Name', render: (u) => <span className="font-semibold text-gray-900">{u.name}</span> },
              { key: 'type', label: 'Type' },
              { key: 'location', label: 'Location' },
              { key: 'temperature', label: 'Temp', render: (u) => (
                <span className={`text-sm font-medium ${u.temperature > 25 ? 'text-orange-600' : 'text-gray-700'}`}>{u.temperature}°C</span>
              )},
              { key: 'load', label: 'Load', render: (u) => (
                <div className="flex items-center gap-2 min-w-[100px]">
                  <ProgressBar value={u.capacity ? Math.round((u.load / u.capacity) * 100) : 0} color="blue" />
                  <span className="text-xs text-gray-500">{u.load}/{u.capacity} kW</span>
                </div>
              )},
              { key: 'status', label: 'Status', render: (u) => <StatusBadge status={coolingStatusMap[u.status]} /> },
            ]}
            actions={(u) => (
              <TableActions
                onEdit={() => openEditCooling(u)}
                onDelete={() => requestDelete('cooling', u.id, u.name)}
              />
            )}
          />
        </SectionCard>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} size="lg">
        <div className="space-y-4">
          {modalMode === 'power' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Input label="Unit Name" value={powerForm.name} onChange={(e) => setPowerForm({ ...powerForm, name: e.target.value })} placeholder="UPS-A1" />
                <Select label="Type" value={powerForm.type} onChange={(e) => setPowerForm({ ...powerForm, type: e.target.value })} options={[
                  { value: 'UPS', label: 'UPS' },
                  { value: 'Generator', label: 'Generator' },
                  { value: 'PDU', label: 'PDU' },
                  { value: 'Transformer', label: 'Transformer' },
                ]} />
              </div>
              <Input label="Location" value={powerForm.location} onChange={(e) => setPowerForm({ ...powerForm, location: e.target.value })} placeholder="Hall A" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <Input label="Capacity (kW)" type="number" min={0} value={powerForm.capacity} onChange={(e) => setPowerForm({ ...powerForm, capacity: e.target.value })} />
                <Input label="Load (kW)" type="number" min={0} value={powerForm.load} onChange={(e) => setPowerForm({ ...powerForm, load: e.target.value })} />
                <Select label="Status" value={powerForm.status} onChange={(e) => setPowerForm({ ...powerForm, status: e.target.value })} options={[
                  { value: 'online', label: 'Online' },
                  { value: 'offline', label: 'Offline' },
                  { value: 'standby', label: 'Standby' },
                  { value: 'maintenance', label: 'Maintenance' },
                ]} />
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <Input label="Unit Name" value={coolingForm.name} onChange={(e) => setCoolingForm({ ...coolingForm, name: e.target.value })} placeholder="CRAC-01" />
                <Select label="Type" value={coolingForm.type} onChange={(e) => setCoolingForm({ ...coolingForm, type: e.target.value })} options={[
                  { value: 'CRAC', label: 'CRAC' },
                  { value: 'Chiller', label: 'Chiller' },
                  { value: 'Fan Wall', label: 'Fan Wall' },
                ]} />
              </div>
              <Input label="Location" value={coolingForm.location} onChange={(e) => setCoolingForm({ ...coolingForm, location: e.target.value })} placeholder="Hall A" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <Input label="Capacity (kW)" type="number" min={0} value={coolingForm.capacity} onChange={(e) => setCoolingForm({ ...coolingForm, capacity: e.target.value })} />
                <Input label="Load (kW)" type="number" min={0} value={coolingForm.load} onChange={(e) => setCoolingForm({ ...coolingForm, load: e.target.value })} />
                <Input label="Temperature (°C)" type="number" step="0.1" value={coolingForm.temperature} onChange={(e) => setCoolingForm({ ...coolingForm, temperature: e.target.value })} />
                <Select label="Status" value={coolingForm.status} onChange={(e) => setCoolingForm({ ...coolingForm, status: e.target.value })} options={[
                  { value: 'running', label: 'Running' },
                  { value: 'standby', label: 'Standby' },
                  { value: 'maintenance', label: 'Maintenance' },
                  { value: 'offline', label: 'Offline' },
                ]} />
              </div>
            </>
          )}
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingId ? 'Save Changes' : 'Add Unit'}</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteTarget(null) }}
        onConfirm={handleDelete}
        title={deleteTarget?.type === 'power' ? 'Delete Power Unit' : 'Delete Cooling Unit'}
        message={`Are you sure you want to delete "${deleteTarget?.name}"? Summary metrics will be recalculated automatically.`}
        confirmLabel="Delete"
      />
    </div>
  )
}
