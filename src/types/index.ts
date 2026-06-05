export type UserRole =
  | 'super-admin'
  | 'data-center-manager'
  | 'system-administrator'
  | 'technician'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: 'active' | 'inactive'
  lastLogin?: string
}

export interface RoleFeature {
  id: string
  label: string
  path: string
  icon: string
  description: string
}

export interface RoleConfig {
  id: UserRole
  label: string
  description: string
  color: string
  dashboardPath: string
  features: RoleFeature[]
}

export interface Server {
  id: string
  name: string
  rack: string
  status: 'online' | 'offline' | 'maintenance'
  cpu: number
  memory: number
  storage: number
}

export interface Rack {
  id: string
  name: string
  location: string
  capacity: number
  occupied: number
  status: 'available' | 'full' | 'maintenance'
}

export interface MaintenanceTask {
  id: string
  title: string
  equipment: string
  assignedTo: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'pending' | 'in-progress' | 'completed' | 'approved'
  scheduledDate: string
}

export interface Alert {
  id: string
  type: string
  message: string
  severity: 'info' | 'warning' | 'critical'
  timestamp: string
  acknowledged: boolean
}

export interface Permission {
  id: string
  name: string
  module: string
  description: string
  roles: string[]
}

export interface NetworkDevice {
  id: string
  name: string
  type: string
  ip: string
  status: 'online' | 'offline'
  uptime: string
}

export interface StorageResource {
  id: string
  name: string
  type: string
  capacity: number
  used: number
  status: 'healthy' | 'warning' | 'critical'
}

export interface WorkOrder {
  id: string
  title: string
  technician: string
  equipment: string
  status: 'open' | 'in-progress' | 'completed'
  createdAt: string
}

export interface ServerConfig extends Server {
  os: string
  ip: string
}

export interface PowerMetrics {
  totalConsumption: number
  upsCapacity: number
  generatorStatus: string
  coolingLoad: number
  pue: number
}

export interface PowerUnit {
  id: string
  name: string
  type: 'UPS' | 'Generator' | 'PDU' | 'Transformer'
  location: string
  capacity: number
  load: number
  status: 'online' | 'offline' | 'standby' | 'maintenance'
}

export interface CoolingUnit {
  id: string
  name: string
  type: 'CRAC' | 'Chiller' | 'Fan Wall'
  location: string
  capacity: number
  load: number
  temperature: number
  status: 'running' | 'standby' | 'maintenance' | 'offline'
}

export interface EnvironmentalMetrics {
  temperature: number
  humidity: number
  coolingUnits: number
  activeAlerts: number
}

export interface EnvironmentalZone {
  id: string
  name: string
  temperature: number
  humidity: number
  status: string
}

export interface BackupRecord {
  id: string
  type: string
  date: string
  size: string
  status: string
}

export interface BackupJob {
  id: string
  name: string
  schedule: string
  lastRun: string
  status: string
  size: string
}

export interface ComponentReplacement {
  id: string
  equipment: string
  component: string
  oldSerial: string
  newSerial: string
  date: string
  status: string
}

export interface MaintenanceRecord {
  id: string
  equipment: string
  type: string
  description: string
  duration: string
  date: string
}

export interface MaintenanceReport {
  id: string
  title: string
  equipment: string
  summary: string
  status: string
  submittedAt: string
}

export interface UptimeRecord {
  id: string
  name: string
  uptime: number
  lastDowntime: string
}

export interface GeneratedReport {
  id: string
  title: string
  date: string
  size: string
  category: 'system' | 'operational'
}

export interface DCSettings {
  dcName: string
  location: string
  timezone: string
  alertThreshold: string
  backupSchedule: string
  maintenanceWindow: string
  maxRackCapacity: string
}

export interface InspectedEquipment {
  serverId: string
  inspectedAt: string
  notes: string
}
