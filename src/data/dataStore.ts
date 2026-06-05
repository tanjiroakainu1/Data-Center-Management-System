import type {
  ServerConfig, Rack, MaintenanceTask, Alert, Permission,
  NetworkDevice, StorageResource, WorkOrder, PowerMetrics, PowerUnit, CoolingUnit,
  EnvironmentalMetrics, EnvironmentalZone, BackupRecord, BackupJob, ComponentReplacement,
  MaintenanceRecord, MaintenanceReport, UptimeRecord, GeneratedReport, DCSettings, InspectedEquipment,
} from '../types'

const DATA_STORAGE_KEY = 'dcms_data'

export interface DCMSData {
  servers: ServerConfig[]
  racks: Rack[]
  maintenanceTasks: MaintenanceTask[]
  alerts: Alert[]
  permissions: Permission[]
  networkDevices: NetworkDevice[]
  storageResources: StorageResource[]
  workOrders: WorkOrder[]
  powerMetrics: PowerMetrics
  powerUnits: PowerUnit[]
  coolingUnits: CoolingUnit[]
  environmentalMetrics: EnvironmentalMetrics
  environmentalZones: EnvironmentalZone[]
  backups: BackupRecord[]
  backupJobs: BackupJob[]
  componentReplacements: ComponentReplacement[]
  maintenanceRecords: MaintenanceRecord[]
  maintenanceReports: MaintenanceReport[]
  uptimeRecords: UptimeRecord[]
  systemReports: GeneratedReport[]
  operationalReports: GeneratedReport[]
  dcSettings: DCSettings
  inspectedEquipment: InspectedEquipment[]
}

const DEFAULT_DATA: DCMSData = {
  servers: [
    { id: 'SRV-001', name: 'Web Server 01', rack: 'R-A01', status: 'online', cpu: 45, memory: 62, storage: 38, os: 'Ubuntu 22.04', ip: '10.0.1.101' },
    { id: 'SRV-002', name: 'DB Server 01', rack: 'R-A02', status: 'online', cpu: 78, memory: 85, storage: 72, os: 'CentOS 8', ip: '10.0.1.102' },
    { id: 'SRV-003', name: 'App Server 01', rack: 'R-B01', status: 'maintenance', cpu: 0, memory: 0, storage: 55, os: 'Ubuntu 22.04', ip: '10.0.2.101' },
    { id: 'SRV-004', name: 'Storage Node 01', rack: 'R-B02', status: 'online', cpu: 32, memory: 48, storage: 91, os: 'Debian 12', ip: '10.0.2.102' },
    { id: 'SRV-005', name: 'Backup Server', rack: 'R-C01', status: 'offline', cpu: 0, memory: 0, storage: 0, os: 'Windows Server 2022', ip: '10.0.3.101' },
  ],
  racks: [
    { id: 'R-A01', name: 'Rack A-01', location: 'Hall A, Row 1', capacity: 42, occupied: 38, status: 'available' },
    { id: 'R-A02', name: 'Rack A-02', location: 'Hall A, Row 2', capacity: 42, occupied: 42, status: 'full' },
    { id: 'R-B01', name: 'Rack B-01', location: 'Hall B, Row 1', capacity: 42, occupied: 28, status: 'maintenance' },
    { id: 'R-C01', name: 'Rack C-01', location: 'Hall C, Row 1', capacity: 42, occupied: 15, status: 'available' },
  ],
  maintenanceTasks: [
    { id: 'MT-001', title: 'Replace failed HDD', equipment: 'SRV-003', assignedTo: 'Tech User', priority: 'high', status: 'in-progress', scheduledDate: '2026-06-05' },
    { id: 'MT-002', title: 'UPS battery check', equipment: 'UPS-A1', assignedTo: 'John Smith', priority: 'medium', status: 'pending', scheduledDate: '2026-06-06' },
    { id: 'MT-003', title: 'Network switch firmware', equipment: 'SW-CORE-01', assignedTo: 'SysAdmin User', priority: 'low', status: 'completed', scheduledDate: '2026-06-04' },
    { id: 'MT-004', title: 'Cooling unit inspection', equipment: 'CRAC-02', assignedTo: 'Tech User', priority: 'critical', status: 'pending', scheduledDate: '2026-06-05' },
  ],
  alerts: [
    { id: 'AL-001', type: 'Temperature', message: 'Hall B temperature above threshold (28°C)', severity: 'warning', timestamp: '2026-06-05 10:22', acknowledged: false },
    { id: 'AL-002', type: 'Hardware', message: 'SRV-005 offline - no heartbeat detected', severity: 'critical', timestamp: '2026-06-05 09:45', acknowledged: false },
    { id: 'AL-003', type: 'Power', message: 'UPS-A1 battery at 85% capacity', severity: 'info', timestamp: '2026-06-05 08:00', acknowledged: true },
    { id: 'AL-004', type: 'Storage', message: 'Storage Node 01 at 91% capacity', severity: 'warning', timestamp: '2026-06-05 07:30', acknowledged: false },
  ],
  permissions: [
    { id: 'P-001', name: 'user.create', module: 'User Management', description: 'Create new users', roles: ['super-admin'] },
    { id: 'P-002', name: 'user.edit', module: 'User Management', description: 'Edit user accounts', roles: ['super-admin'] },
    { id: 'P-003', name: 'server.manage', module: 'Server Management', description: 'Manage server configurations', roles: ['super-admin', 'system-administrator'] },
    { id: 'P-004', name: 'rack.view', module: 'Rack Management', description: 'View rack information', roles: ['super-admin', 'data-center-manager', 'system-administrator'] },
    { id: 'P-005', name: 'maintenance.approve', module: 'Maintenance', description: 'Approve maintenance requests', roles: ['super-admin', 'data-center-manager'] },
    { id: 'P-006', name: 'maintenance.perform', module: 'Maintenance', description: 'Perform maintenance tasks', roles: ['technician'] },
  ],
  networkDevices: [
    { id: 'NET-001', name: 'Core Switch 01', type: 'Switch', ip: '10.0.0.1', status: 'online', uptime: '99.98%' },
    { id: 'NET-002', name: 'Firewall 01', type: 'Firewall', ip: '10.0.0.2', status: 'online', uptime: '99.95%' },
    { id: 'NET-003', name: 'Router 01', type: 'Router', ip: '10.0.0.3', status: 'online', uptime: '99.99%' },
    { id: 'NET-004', name: 'Access Switch B2', type: 'Switch', ip: '10.0.1.10', status: 'offline', uptime: '0%' },
  ],
  storageResources: [
    { id: 'STO-001', name: 'SAN Primary', type: 'SAN', capacity: 50000, used: 38500, status: 'healthy' },
    { id: 'STO-002', name: 'NAS Backup', type: 'NAS', capacity: 20000, used: 18200, status: 'warning' },
    { id: 'STO-003', name: 'Object Storage', type: 'Object', capacity: 100000, used: 45000, status: 'healthy' },
  ],
  workOrders: [
    { id: 'WO-001', title: 'Replace RAM module on SRV-003', technician: 'Tech User', equipment: 'SRV-003', status: 'in-progress', createdAt: '2026-06-05' },
    { id: 'WO-002', title: 'Clean air filters CRAC-02', technician: 'John Smith', equipment: 'CRAC-02', status: 'open', createdAt: '2026-06-05' },
    { id: 'WO-003', title: 'Cable management Rack B-01', technician: 'Tech User', equipment: 'R-B01', status: 'completed', createdAt: '2026-06-04' },
  ],
  powerMetrics: {
    totalConsumption: 2450,
    upsCapacity: 3000,
    generatorStatus: 'Standby',
    coolingLoad: 1850,
    pue: 1.42,
  },
  powerUnits: [
    { id: 'PU-001', name: 'UPS-A1', type: 'UPS', location: 'Hall A', capacity: 3000, load: 2450, status: 'online' },
    { id: 'PU-002', name: 'Generator-1', type: 'Generator', location: 'Building A', capacity: 5000, load: 0, status: 'standby' },
    { id: 'PU-003', name: 'PDU-Hall-B', type: 'PDU', location: 'Hall B', capacity: 800, load: 620, status: 'online' },
    { id: 'PU-004', name: 'Transformer-Main', type: 'Transformer', location: 'Electrical Room', capacity: 4000, load: 3100, status: 'online' },
  ],
  coolingUnits: [
    { id: 'CU-001', name: 'CRAC-01', type: 'CRAC', location: 'Hall A', capacity: 250, load: 210, temperature: 22.1, status: 'running' },
    { id: 'CU-002', name: 'CRAC-02', type: 'CRAC', location: 'Hall B', capacity: 250, load: 195, temperature: 23.8, status: 'running' },
    { id: 'CU-003', name: 'CRAC-03', type: 'CRAC', location: 'Hall C', capacity: 250, load: 180, temperature: 21.9, status: 'running' },
    { id: 'CU-004', name: 'Chiller-01', type: 'Chiller', location: 'Roof', capacity: 1200, load: 980, temperature: 18.5, status: 'running' },
    { id: 'CU-005', name: 'CRAC-04', type: 'CRAC', location: 'Server Room', capacity: 300, load: 265, temperature: 20.5, status: 'running' },
    { id: 'CU-006', name: 'CRAC-05', type: 'CRAC', location: 'Hall A', capacity: 250, load: 0, temperature: 22.0, status: 'standby' },
    { id: 'CU-007', name: 'CRAC-06', type: 'CRAC', location: 'Hall B', capacity: 250, load: 0, temperature: 22.5, status: 'maintenance' },
    { id: 'CU-008', name: 'Fan Wall-01', type: 'Fan Wall', location: 'Server Room', capacity: 150, load: 120, temperature: 21.0, status: 'running' },
  ],
  environmentalMetrics: {
    temperature: 22.5,
    humidity: 45,
    coolingUnits: 8,
    activeAlerts: 2,
  },
  environmentalZones: [
    { id: 'EZ-001', name: 'Hall A', temperature: 22.1, humidity: 44, status: 'Normal' },
    { id: 'EZ-002', name: 'Hall B', temperature: 23.8, humidity: 46, status: 'Normal' },
    { id: 'EZ-003', name: 'Hall C', temperature: 21.9, humidity: 43, status: 'Normal' },
    { id: 'EZ-004', name: 'Server Room', temperature: 20.5, humidity: 42, status: 'Normal' },
  ],
  backups: [
    { id: 'BK-001', type: 'Full Backup', date: '2026-06-05 02:00', size: '45.2 GB', status: 'completed' },
    { id: 'BK-002', type: 'Incremental', date: '2026-06-04 02:00', size: '2.1 GB', status: 'completed' },
    { id: 'BK-003', type: 'Full Backup', date: '2026-06-03 02:00', size: '44.8 GB', status: 'completed' },
    { id: 'BK-004', type: 'Incremental', date: '2026-06-02 02:00', size: '1.9 GB', status: 'failed' },
  ],
  backupJobs: [
    { id: 'BJ-001', name: 'Daily Full Backup', schedule: 'Daily 02:00', lastRun: '2026-06-05 02:00', status: 'completed', size: '45.2 GB' },
    { id: 'BJ-002', name: 'Incremental Backup', schedule: 'Every 6 hours', lastRun: '2026-06-05 06:00', status: 'completed', size: '1.2 GB' },
    { id: 'BJ-003', name: 'Database Backup', schedule: 'Daily 03:00', lastRun: '2026-06-05 03:00', status: 'completed', size: '8.5 GB' },
    { id: 'BJ-004', name: 'Config Backup', schedule: 'Weekly', lastRun: '2026-06-02 04:00', status: 'pending', size: '-' },
  ],
  componentReplacements: [
    { id: 'CR-001', equipment: 'SRV-003', component: 'HDD 2TB', oldSerial: 'SN-HDD-8821', newSerial: 'SN-HDD-9902', date: '2026-06-05', status: 'completed' },
    { id: 'CR-002', equipment: 'SRV-001', component: 'RAM 32GB', oldSerial: 'SN-RAM-4412', newSerial: 'SN-RAM-5533', date: '2026-06-04', status: 'completed' },
  ],
  maintenanceRecords: [
    { id: 'MR-001', equipment: 'SRV-003', type: 'Repair', description: 'Replaced failed HDD in bay 2', duration: '2h 30m', date: '2026-06-05' },
    { id: 'MR-002', equipment: 'CRAC-02', type: 'Inspection', description: 'Cleaned air filters and checked coolant levels', duration: '1h 15m', date: '2026-06-04' },
  ],
  maintenanceReports: [
    { id: 'RPT-001', title: 'HDD Replacement Report', equipment: 'SRV-003', summary: 'Replaced failed 2TB HDD in bay 2. System restored.', status: 'submitted', submittedAt: '2026-06-05 11:30' },
    { id: 'RPT-002', title: 'CRAC Unit Inspection', equipment: 'CRAC-02', summary: 'Filters cleaned, coolant levels normal.', status: 'submitted', submittedAt: '2026-06-04 15:00' },
  ],
  uptimeRecords: [
    { id: 'UP-001', name: 'Web Server 01', uptime: 99.99, lastDowntime: '2026-03-15' },
    { id: 'UP-002', name: 'DB Server 01', uptime: 99.95, lastDowntime: '2026-04-02' },
    { id: 'UP-003', name: 'Core Switch 01', uptime: 99.98, lastDowntime: '2026-02-20' },
    { id: 'UP-004', name: 'SAN Primary', uptime: 99.97, lastDowntime: '2026-01-10' },
  ],
  systemReports: [
    { id: 'SR-001', title: 'Last System Overview', date: '2026-06-04', size: '2.4 MB', category: 'system' },
    { id: 'SR-002', title: 'Security Audit Q2', date: '2026-06-01', size: '1.8 MB', category: 'system' },
    { id: 'SR-003', title: 'Infrastructure Summary', date: '2026-05-28', size: '3.1 MB', category: 'system' },
  ],
  operationalReports: [
    { id: 'OR-001', title: 'Daily Ops - Jun 4', date: '2026-06-04', size: '1.2 MB', category: 'operational' },
    { id: 'OR-002', title: 'Weekly Ops - Week 22', date: '2026-05-28', size: '2.8 MB', category: 'operational' },
    { id: 'OR-003', title: 'Rack Utilization - May', date: '2026-05-31', size: '980 KB', category: 'operational' },
    { id: 'OR-004', title: 'Maintenance Summary - Q2', date: '2026-06-01', size: '1.5 MB', category: 'operational' },
  ],
  dcSettings: {
    dcName: 'Primary Data Center',
    location: 'Building A, Floor 2',
    timezone: 'UTC+8',
    alertThreshold: '85',
    backupSchedule: 'daily',
    maintenanceWindow: '02:00-04:00',
    maxRackCapacity: '42',
  },
  inspectedEquipment: [],
}

function loadData(): DCMSData {
  try {
    const raw = localStorage.getItem(DATA_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DCMSData>
      const merged = { ...structuredClone(DEFAULT_DATA), ...parsed } as DCMSData
      if (!parsed.powerUnits) merged.powerUnits = structuredClone(DEFAULT_DATA.powerUnits)
      if (!parsed.coolingUnits) merged.coolingUnits = structuredClone(DEFAULT_DATA.coolingUnits)
      return merged
    }
  } catch {
    /* fall through to defaults */
  }
  localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(DEFAULT_DATA))
  return structuredClone(DEFAULT_DATA)
}

function recalculatePowerEnvironmental(d: DCMSData): void {
  const activePower = d.powerUnits.filter((u) => u.status === 'online')
  d.powerMetrics.totalConsumption = activePower.reduce((s, u) => s + u.load, 0)
  const upsUnits = d.powerUnits.filter((u) => u.type === 'UPS')
  if (upsUnits.length) d.powerMetrics.upsCapacity = upsUnits.reduce((s, u) => s + u.capacity, 0)

  const generator = d.powerUnits.find((u) => u.type === 'Generator')
  if (generator) {
    d.powerMetrics.generatorStatus = generator.status === 'standby' ? 'Standby'
      : generator.status === 'online' ? 'Running'
      : generator.status.charAt(0).toUpperCase() + generator.status.slice(1)
  }

  const runningCooling = d.coolingUnits.filter((u) => u.status === 'running')
  d.powerMetrics.coolingLoad = runningCooling.reduce((s, u) => s + u.load, 0)
  d.environmentalMetrics.coolingUnits = runningCooling.length
  if (runningCooling.length) {
    d.environmentalMetrics.temperature = Math.round(
      runningCooling.reduce((s, u) => s + u.temperature, 0) / runningCooling.length * 10,
    ) / 10
  }
  d.environmentalMetrics.activeAlerts = d.coolingUnits.filter(
    (u) => u.status === 'maintenance' || u.status === 'offline' || u.temperature > 25,
  ).length
}

function saveData(data: DCMSData): void {
  localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data))
}

function mutate(mutator: (data: DCMSData) => void): DCMSData {
  const data = loadData()
  mutator(data)
  saveData(data)
  return data
}

export function getServers(): ServerConfig[] { return loadData().servers }
export function getRacks(): Rack[] { return loadData().racks }
export function getMaintenanceTasks(): MaintenanceTask[] { return loadData().maintenanceTasks }
export function getAlerts(): Alert[] { return loadData().alerts }
export function getPermissions(): Permission[] { return loadData().permissions }
export function getNetworkDevices(): NetworkDevice[] { return loadData().networkDevices }
export function getStorageResources(): StorageResource[] { return loadData().storageResources }
export function getWorkOrders(): WorkOrder[] { return loadData().workOrders }
export function getPowerMetrics(): PowerMetrics { return loadData().powerMetrics }
export function getPowerUnits(): PowerUnit[] { return loadData().powerUnits }
export function getCoolingUnits(): CoolingUnit[] { return loadData().coolingUnits }
export function getEnvironmentalMetrics(): EnvironmentalMetrics { return loadData().environmentalMetrics }
export function getEnvironmentalZones(): EnvironmentalZone[] { return loadData().environmentalZones }
export function getBackups(): BackupRecord[] { return loadData().backups }
export function getBackupJobs(): BackupJob[] { return loadData().backupJobs }
export function getComponentReplacements(): ComponentReplacement[] { return loadData().componentReplacements }
export function getMaintenanceRecords(): MaintenanceRecord[] { return loadData().maintenanceRecords }
export function getMaintenanceReports(): MaintenanceReport[] { return loadData().maintenanceReports }
export function getUptimeRecords(): UptimeRecord[] { return loadData().uptimeRecords }

export function addUptimeRecord(record: Omit<UptimeRecord, 'id'>): UptimeRecord {
  const newRecord = { ...record, id: `UP-${Date.now()}` }
  mutate((d) => { d.uptimeRecords.push(newRecord) })
  return newRecord
}

export function updateUptimeRecord(id: string, updates: Partial<UptimeRecord>): void {
  mutate((d) => {
    const i = d.uptimeRecords.findIndex((r) => r.id === id)
    if (i !== -1) d.uptimeRecords[i] = { ...d.uptimeRecords[i], ...updates }
  })
}

export function deleteUptimeRecord(id: string): void {
  mutate((d) => { d.uptimeRecords = d.uptimeRecords.filter((r) => r.id !== id) })
}

export function getSystemReports(): GeneratedReport[] { return loadData().systemReports }
export function getOperationalReports(): GeneratedReport[] { return loadData().operationalReports }
export function getDCSettings(): DCSettings { return loadData().dcSettings }
export function getInspectedEquipment(): InspectedEquipment[] { return loadData().inspectedEquipment }

export function updateServer(id: string, updates: Partial<ServerConfig>): void {
  mutate((d) => {
    const i = d.servers.findIndex((s) => s.id === id)
    if (i !== -1) d.servers[i] = { ...d.servers[i], ...updates }
  })
}

export function addServer(server: Omit<ServerConfig, 'id'>): ServerConfig {
  const newServer = { ...server, id: `SRV-${Date.now()}` }
  mutate((d) => { d.servers.push(newServer) })
  return newServer
}

export function deleteServer(id: string): void {
  mutate((d) => { d.servers = d.servers.filter((s) => s.id !== id) })
}

export function addRack(rack: Omit<Rack, 'id'>): Rack {
  const newRack = { ...rack, id: `R-${Date.now()}` }
  mutate((d) => { d.racks.push(newRack) })
  return newRack
}

export function deleteRack(id: string): void {
  mutate((d) => { d.racks = d.racks.filter((r) => r.id !== id) })
}

export function updateRack(id: string, updates: Partial<Rack>): void {
  mutate((d) => {
    const i = d.racks.findIndex((r) => r.id === id)
    if (i !== -1) d.racks[i] = { ...d.racks[i], ...updates }
  })
}

export function setMaintenanceTasks(tasks: MaintenanceTask[]): void {
  mutate((d) => { d.maintenanceTasks = tasks })
}

export function updateMaintenanceTask(id: string, updates: Partial<MaintenanceTask>): void {
  mutate((d) => {
    const i = d.maintenanceTasks.findIndex((t) => t.id === id)
    if (i !== -1) d.maintenanceTasks[i] = { ...d.maintenanceTasks[i], ...updates }
  })
}

export function addMaintenanceTask(task: Omit<MaintenanceTask, 'id'>): MaintenanceTask {
  const newTask = { ...task, id: `MT-${Date.now()}` }
  mutate((d) => { d.maintenanceTasks.push(newTask) })
  return newTask
}

export function deleteMaintenanceTask(id: string): void {
  mutate((d) => { d.maintenanceTasks = d.maintenanceTasks.filter((t) => t.id !== id) })
}

export function setAlerts(alerts: Alert[]): void {
  mutate((d) => { d.alerts = alerts })
}

export function updateAlert(id: string, updates: Partial<Alert>): void {
  mutate((d) => {
    const i = d.alerts.findIndex((a) => a.id === id)
    if (i !== -1) d.alerts[i] = { ...d.alerts[i], ...updates }
  })
}

export function setPermissions(permissions: Permission[]): void {
  mutate((d) => { d.permissions = permissions })
}

export function addPermission(perm: Omit<Permission, 'id'>): Permission {
  const newPerm = { ...perm, id: `P-${Date.now()}` }
  mutate((d) => { d.permissions.push(newPerm) })
  return newPerm
}

export function updatePermission(id: string, updates: Partial<Permission>): void {
  mutate((d) => {
    const i = d.permissions.findIndex((p) => p.id === id)
    if (i !== -1) d.permissions[i] = { ...d.permissions[i], ...updates }
  })
}

export function deletePermission(id: string): void {
  mutate((d) => { d.permissions = d.permissions.filter((p) => p.id !== id) })
}

export function setNetworkDevices(devices: NetworkDevice[]): void {
  mutate((d) => { d.networkDevices = devices })
}

export function addNetworkDevice(device: Omit<NetworkDevice, 'id'>): NetworkDevice {
  const newDevice = { ...device, id: `NET-${Date.now()}` }
  mutate((d) => { d.networkDevices.push(newDevice) })
  return newDevice
}

export function updateNetworkDevice(id: string, updates: Partial<NetworkDevice>): void {
  mutate((d) => {
    const i = d.networkDevices.findIndex((n) => n.id === id)
    if (i !== -1) d.networkDevices[i] = { ...d.networkDevices[i], ...updates }
  })
}

export function deleteNetworkDevice(id: string): void {
  mutate((d) => { d.networkDevices = d.networkDevices.filter((n) => n.id !== id) })
}

export function setStorageResources(resources: StorageResource[]): void {
  mutate((d) => { d.storageResources = resources })
}

export function addStorageResource(resource: Omit<StorageResource, 'id'>): StorageResource {
  const newResource = { ...resource, id: `STO-${Date.now()}` }
  mutate((d) => { d.storageResources.push(newResource) })
  return newResource
}

export function updateStorageResource(id: string, updates: Partial<StorageResource>): void {
  mutate((d) => {
    const i = d.storageResources.findIndex((s) => s.id === id)
    if (i !== -1) d.storageResources[i] = { ...d.storageResources[i], ...updates }
  })
}

export function deleteStorageResource(id: string): void {
  mutate((d) => { d.storageResources = d.storageResources.filter((s) => s.id !== id) })
}

export function setWorkOrders(orders: WorkOrder[]): void {
  mutate((d) => { d.workOrders = orders })
}

export function updateWorkOrder(id: string, updates: Partial<WorkOrder>): void {
  mutate((d) => {
    const i = d.workOrders.findIndex((w) => w.id === id)
    if (i !== -1) d.workOrders[i] = { ...d.workOrders[i], ...updates }
  })
}

export function addWorkOrder(order: Omit<WorkOrder, 'id'>): WorkOrder {
  const newOrder = { ...order, id: `WO-${Date.now()}` }
  mutate((d) => { d.workOrders.unshift(newOrder) })
  return newOrder
}

export function deleteWorkOrder(id: string): void {
  mutate((d) => { d.workOrders = d.workOrders.filter((w) => w.id !== id) })
}

export function setEnvironmentalMetrics(metrics: EnvironmentalMetrics): void {
  mutate((d) => { d.environmentalMetrics = metrics })
}

export function addPowerUnit(unit: Omit<PowerUnit, 'id'>): PowerUnit {
  const newUnit = { ...unit, id: `PU-${Date.now()}` }
  mutate((d) => {
    d.powerUnits.push(newUnit)
    recalculatePowerEnvironmental(d)
  })
  return newUnit
}

export function updatePowerUnit(id: string, updates: Partial<PowerUnit>): void {
  mutate((d) => {
    const i = d.powerUnits.findIndex((u) => u.id === id)
    if (i !== -1) d.powerUnits[i] = { ...d.powerUnits[i], ...updates }
    recalculatePowerEnvironmental(d)
  })
}

export function deletePowerUnit(id: string): void {
  mutate((d) => {
    d.powerUnits = d.powerUnits.filter((u) => u.id !== id)
    recalculatePowerEnvironmental(d)
  })
}

export function addCoolingUnit(unit: Omit<CoolingUnit, 'id'>): CoolingUnit {
  const newUnit = { ...unit, id: `CU-${Date.now()}` }
  mutate((d) => {
    d.coolingUnits.push(newUnit)
    recalculatePowerEnvironmental(d)
  })
  return newUnit
}

export function updateCoolingUnit(id: string, updates: Partial<CoolingUnit>): void {
  mutate((d) => {
    const i = d.coolingUnits.findIndex((u) => u.id === id)
    if (i !== -1) d.coolingUnits[i] = { ...d.coolingUnits[i], ...updates }
    recalculatePowerEnvironmental(d)
  })
}

export function deleteCoolingUnit(id: string): void {
  mutate((d) => {
    d.coolingUnits = d.coolingUnits.filter((u) => u.id !== id)
    recalculatePowerEnvironmental(d)
  })
}

export function setEnvironmentalZones(zones: EnvironmentalZone[]): void {
  mutate((d) => { d.environmentalZones = zones })
}

export function setBackups(backups: BackupRecord[]): void {
  mutate((d) => { d.backups = backups })
}

export function addBackup(backup: Omit<BackupRecord, 'id'>): BackupRecord {
  const newBackup = { ...backup, id: `BK-${Date.now()}` }
  mutate((d) => { d.backups.unshift(newBackup) })
  return newBackup
}

export function setBackupJobs(jobs: BackupJob[]): void {
  mutate((d) => { d.backupJobs = jobs })
}

export function updateBackupJob(id: string, updates: Partial<BackupJob>): void {
  mutate((d) => {
    const i = d.backupJobs.findIndex((j) => j.id === id)
    if (i !== -1) d.backupJobs[i] = { ...d.backupJobs[i], ...updates }
  })
}

export function addComponentReplacement(item: Omit<ComponentReplacement, 'id'>): ComponentReplacement {
  const newItem = { ...item, id: `CR-${Date.now()}` }
  mutate((d) => { d.componentReplacements.unshift(newItem) })
  return newItem
}

export function updateComponentReplacement(id: string, updates: Partial<ComponentReplacement>): void {
  mutate((d) => {
    const i = d.componentReplacements.findIndex((r) => r.id === id)
    if (i !== -1) d.componentReplacements[i] = { ...d.componentReplacements[i], ...updates }
  })
}

export function deleteComponentReplacement(id: string): void {
  mutate((d) => { d.componentReplacements = d.componentReplacements.filter((r) => r.id !== id) })
}

export function addMaintenanceRecord(record: Omit<MaintenanceRecord, 'id'>): MaintenanceRecord {
  const newRecord = { ...record, id: `MR-${Date.now()}` }
  mutate((d) => { d.maintenanceRecords.unshift(newRecord) })
  return newRecord
}

export function addMaintenanceReport(report: Omit<MaintenanceReport, 'id'>): MaintenanceReport {
  const newReport = { ...report, id: `RPT-${Date.now()}` }
  mutate((d) => { d.maintenanceReports.unshift(newReport) })
  return newReport
}

export function addSystemReport(report: Omit<GeneratedReport, 'id'>): GeneratedReport {
  const newReport = { ...report, id: `SR-${Date.now()}` }
  mutate((d) => { d.systemReports.unshift(newReport) })
  return newReport
}

export function addOperationalReport(report: Omit<GeneratedReport, 'id'>): GeneratedReport {
  const newReport = { ...report, id: `OR-${Date.now()}` }
  mutate((d) => { d.operationalReports.unshift(newReport) })
  return newReport
}

export function saveDCSettings(settings: DCSettings): void {
  mutate((d) => { d.dcSettings = settings })
}

export function addInspectedEquipment(item: InspectedEquipment): void {
  mutate((d) => {
    d.inspectedEquipment = d.inspectedEquipment.filter((e) => e.serverId !== item.serverId)
    d.inspectedEquipment.push(item)
  })
}

export function refreshServerMetrics(): void {
  mutate((d) => {
    d.servers = d.servers.map((s) =>
      s.status === 'online'
        ? {
            ...s,
            cpu: Math.min(100, Math.max(0, s.cpu + Math.floor(Math.random() * 10 - 5))),
            memory: Math.min(100, Math.max(0, s.memory + Math.floor(Math.random() * 10 - 5))),
          }
        : s
    )
  })
}

export function refreshEnvironmentalReadings(): void {
  mutate((d) => {
    d.environmentalMetrics = {
      ...d.environmentalMetrics,
      temperature: +(20 + Math.random() * 5).toFixed(1),
      humidity: Math.round(40 + Math.random() * 15),
    }
    d.environmentalZones = d.environmentalZones.map((z) => ({
      ...z,
      temperature: +(20 + Math.random() * 4).toFixed(1),
      humidity: Math.round(40 + Math.random() * 10),
    }))
  })
}

export function setServers(servers: ServerConfig[]): void {
  mutate((d) => { d.servers = servers })
}
