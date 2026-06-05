import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth, getRoleDashboardPath } from './context/AuthContext'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { GuestRoute } from './components/auth/GuestRoute'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'

import SuperAdminDashboard from './roles/super-admin/SuperAdminDashboard'
import ManageUsers from './roles/super-admin/ManageUsers'
import ManageRoles from './roles/super-admin/ManageRoles'
import DataCenterSettings from './roles/super-admin/DataCenterSettings'
import ManagePermissions from './roles/super-admin/ManagePermissions'
import InfrastructureRecords from './roles/super-admin/InfrastructureRecords'
import SystemReports from './roles/super-admin/SystemReports'
import BackupRestore from './roles/super-admin/BackupRestore'

import DCMManagerDashboard from './roles/data-center-manager/DCMManagerDashboard'
import MonitorOperations from './roles/data-center-manager/MonitorOperations'
import ManageServersRacks from './roles/data-center-manager/ManageServersRacks'
import ResourceAllocation from './roles/data-center-manager/ResourceAllocation'
import PowerCoolingSystems from './roles/data-center-manager/PowerCoolingSystems'
import ApproveMaintenance from './roles/data-center-manager/ApproveMaintenance'
import PerformanceReports from './roles/data-center-manager/PerformanceReports'
import OperationalReports from './roles/data-center-manager/OperationalReports'

import SysAdminDashboard from './roles/system-administrator/SysAdminDashboard'
import ServerConfigurations from './roles/system-administrator/ServerConfigurations'
import ServerHealthMonitoring from './roles/system-administrator/ServerHealthMonitoring'
import StorageResources from './roles/system-administrator/StorageResources'
import NetworkDevices from './roles/system-administrator/NetworkDevices'
import ScheduleMaintenance from './roles/system-administrator/ScheduleMaintenance'
import SystemUptimeMonitoring from './roles/system-administrator/SystemUptimeMonitoring'
import BackupRecovery from './roles/system-administrator/BackupRecovery'

import TechnicianDashboard from './roles/technician/TechnicianDashboard'
import HardwareMaintenance from './roles/technician/HardwareMaintenance'
import InspectEquipment from './roles/technician/InspectEquipment'
import ReplaceComponents from './roles/technician/ReplaceComponents'
import RecordMaintenance from './roles/technician/RecordMaintenance'
import EnvironmentalConditions from './roles/technician/EnvironmentalConditions'
import UpdateEquipmentStatus from './roles/technician/UpdateEquipmentStatus'
import SubmitMaintenanceReports from './roles/technician/SubmitMaintenanceReports'

function AuthenticatedRedirect() {
  const { isAuthenticated, user } = useAuth()
  if (isAuthenticated && user) return <Navigate to={getRoleDashboardPath(user.role)} replace />
  return <Navigate to="/" replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<GuestRoute><HomePage /></GuestRoute>} />
      <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />

      {/* Super Admin */}
      <Route path="/super-admin" element={<ProtectedRoute allowedRole="super-admin"><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<SuperAdminDashboard />} />
        <Route path="manage-users" element={<ManageUsers />} />
        <Route path="manage-roles" element={<ManageRoles />} />
        <Route path="dc-settings" element={<DataCenterSettings />} />
        <Route path="permissions" element={<ManagePermissions />} />
        <Route path="infrastructure" element={<InfrastructureRecords />} />
        <Route path="system-reports" element={<SystemReports />} />
        <Route path="backup-restore" element={<BackupRestore />} />
      </Route>

      {/* Data Center Manager */}
      <Route path="/data-center-manager" element={<ProtectedRoute allowedRole="data-center-manager"><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<DCMManagerDashboard />} />
        <Route path="monitor-operations" element={<MonitorOperations />} />
        <Route path="servers-racks" element={<ManageServersRacks />} />
        <Route path="resource-allocation" element={<ResourceAllocation />} />
        <Route path="power-cooling" element={<PowerCoolingSystems />} />
        <Route path="approve-maintenance" element={<ApproveMaintenance />} />
        <Route path="performance-reports" element={<PerformanceReports />} />
        <Route path="operational-reports" element={<OperationalReports />} />
      </Route>

      {/* System Administrator */}
      <Route path="/system-administrator" element={<ProtectedRoute allowedRole="system-administrator"><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<SysAdminDashboard />} />
        <Route path="server-config" element={<ServerConfigurations />} />
        <Route path="server-health" element={<ServerHealthMonitoring />} />
        <Route path="storage" element={<StorageResources />} />
        <Route path="network-devices" element={<NetworkDevices />} />
        <Route path="schedule-maintenance" element={<ScheduleMaintenance />} />
        <Route path="system-uptime" element={<SystemUptimeMonitoring />} />
        <Route path="backup-recovery" element={<BackupRecovery />} />
      </Route>

      {/* Technician */}
      <Route path="/technician" element={<ProtectedRoute allowedRole="technician"><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<TechnicianDashboard />} />
        <Route path="hardware-maintenance" element={<HardwareMaintenance />} />
        <Route path="inspect-equipment" element={<InspectEquipment />} />
        <Route path="replace-components" element={<ReplaceComponents />} />
        <Route path="record-maintenance" element={<RecordMaintenance />} />
        <Route path="environmental" element={<EnvironmentalConditions />} />
        <Route path="equipment-status" element={<UpdateEquipmentStatus />} />
        <Route path="submit-reports" element={<SubmitMaintenanceReports />} />
      </Route>

      <Route path="*" element={<AuthenticatedRedirect />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
