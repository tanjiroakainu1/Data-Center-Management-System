import { lazy, Suspense } from 'react'
import { Wrench, ClipboardList, Thermometer, AlertTriangle, Loader2, BarChart3 } from 'lucide-react'
import { PageHeader, StatCard, StatusBadge, SectionCard } from '../../components/ui'
import { useAuth } from '../../context/AuthContext'
import { getWorkOrders, getMaintenanceTasks, getEnvironmentalMetrics } from '../../data/dataStore'

const TechnicianCharts = lazy(() =>
  import('./TechnicianCharts').then((m) => ({ default: m.TechnicianCharts })),
)

export default function TechnicianDashboard() {
  const { user } = useAuth()
  const workOrders = getWorkOrders()
  const maintenanceTasks = getMaintenanceTasks()
  const environmentalMetrics = getEnvironmentalMetrics()

  const myWorkOrders = workOrders.filter((w) => w.technician === user?.name)
  const myTasks = maintenanceTasks.filter((t) => t.assignedTo === user?.name)
  const openOrders = myWorkOrders.filter((w) => w.status !== 'completed').length
  const pendingTasks = myTasks.filter((t) => t.status === 'pending' || t.status === 'in-progress').length
  const completedOrders = myWorkOrders.filter((w) => w.status === 'completed').length

  return (
    <div>
      <PageHeader
        title="Technician Dashboard"
        description="Hardware maintenance, field analytics, and equipment management overview"
        actions={
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 ring-1 ring-orange-100 text-xs font-semibold text-orange-700">
            <BarChart3 className="w-3.5 h-3.5" />
            {myWorkOrders.length} orders · {myTasks.length} tasks
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Open Work Orders" value={openOrders} subtitle={`${completedOrders} completed`} icon={<Wrench className="w-5 h-5" />} color="orange" />
        <StatCard title="Pending Tasks" value={pendingTasks} icon={<ClipboardList className="w-5 h-5" />} color="blue" />
        <StatCard title="Temperature" value={`${environmentalMetrics.temperature}°C`} subtitle={`Humidity ${environmentalMetrics.humidity}%`} icon={<Thermometer className="w-5 h-5" />} color="green" />
        <StatCard title="Env. Alerts" value={environmentalMetrics.activeAlerts} icon={<AlertTriangle className="w-5 h-5" />} color="red" />
      </div>

      <Suspense fallback={
        <div className="panel-card p-12 flex flex-col items-center justify-center gap-3 mb-8">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
          <p className="text-sm text-gray-500 font-medium">Loading field analytics…</p>
        </div>
      }>
        <TechnicianCharts technicianName={user?.name} />
      </Suspense>

      <div className="flex items-center gap-2 mb-4 sm:mb-5">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400 px-2">My Assignments</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <SectionCard title="My Work Orders" icon={<Wrench className="w-4 h-4 text-orange-600" />}>
          <div className="px-4 py-2">
            {myWorkOrders.length === 0 ? (
              <p className="text-sm text-gray-400 py-6 text-center">No work orders assigned</p>
            ) : (
              <div className="divide-y divide-gray-50">
                {myWorkOrders.map((wo) => (
                  <div key={wo.id} className="flex items-center justify-between gap-2 py-3 px-2 -mx-2 rounded-xl hover:bg-gray-50/80 transition-colors min-w-0">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">{wo.title}</p>
                      <p className="text-xs text-gray-500 truncate">{wo.equipment} · {wo.createdAt}</p>
                    </div>
                    <StatusBadge status={wo.status} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </SectionCard>
        <SectionCard title="Assigned Tasks" icon={<ClipboardList className="w-4 h-4 text-primary-600" />}>
          <div className="px-4 py-2">
            {myTasks.length === 0 ? (
              <p className="text-sm text-gray-400 py-6 text-center">No tasks assigned</p>
            ) : (
              <div className="divide-y divide-gray-50">
                {myTasks.map((t) => (
                  <div key={t.id} className="flex items-center justify-between gap-2 py-3 px-2 -mx-2 rounded-xl hover:bg-gray-50/80 transition-colors min-w-0">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">{t.title}</p>
                      <p className="text-xs text-gray-500">{t.scheduledDate} · {t.equipment}</p>
                    </div>
                    <StatusBadge status={t.priority} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
