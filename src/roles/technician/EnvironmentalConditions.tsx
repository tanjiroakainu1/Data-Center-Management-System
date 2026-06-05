import { useState } from 'react'
import { Thermometer, Droplets, RefreshCw } from 'lucide-react'
import { PageHeader, StatCard, Button, Toast } from '../../components/ui'
import { getEnvironmentalMetrics, getEnvironmentalZones, refreshEnvironmentalReadings } from '../../data/dataStore'

export default function EnvironmentalConditions() {
  const [metrics, setMetricsState] = useState(getEnvironmentalMetrics)
  const [zones, setZonesState] = useState(getEnvironmentalZones)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const refresh = () => {
    setMetricsState(getEnvironmentalMetrics())
    setZonesState(getEnvironmentalZones())
  }

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => {
      refreshEnvironmentalReadings()
      refresh()
      setRefreshing(false)
      setToast({ message: 'Environmental readings updated', type: 'success' })
    }, 1000)
  }

  const tempStatus = metrics.temperature > 25 ? 'warning' : 'normal'
  const humidityStatus = metrics.humidity > 60 || metrics.humidity < 30 ? 'warning' : 'normal'

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Environmental Conditions" description="Monitor environmental conditions in the data center" actions={
        <Button onClick={handleRefresh} disabled={refreshing}><RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} /> Refresh Readings</Button>
      } />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Temperature" value={`${metrics.temperature}°C`} subtitle={tempStatus === 'warning' ? 'Above normal' : 'Normal range'} icon={<Thermometer className="w-5 h-5" />} color={tempStatus === 'warning' ? 'orange' : 'green'} />
        <StatCard title="Humidity" value={`${metrics.humidity}%`} subtitle={humidityStatus === 'warning' ? 'Out of range' : 'Normal range'} icon={<Droplets className="w-5 h-5" />} color={humidityStatus === 'warning' ? 'orange' : 'blue'} />
        <StatCard title="Cooling Units" value={metrics.coolingUnits} subtitle="Active CRAC units" icon={<Thermometer className="w-5 h-5" />} color="blue" />
        <StatCard title="Active Alerts" value={metrics.activeAlerts} icon={<Thermometer className="w-5 h-5" />} color="red" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {zones.map((zone) => (
          <div key={zone.id} className="panel-card p-5">
            <h3 className="font-semibold text-gray-900 mb-3">{zone.name}</h3>
            <div className="flex justify-between py-2 border-b"><span className="text-sm text-gray-500">Temperature</span><span className="text-sm font-medium">{zone.temperature}°C</span></div>
            <div className="flex justify-between py-2 border-b"><span className="text-sm text-gray-500">Humidity</span><span className="text-sm font-medium">{zone.humidity}%</span></div>
            <div className="flex justify-between py-2"><span className="text-sm text-gray-500">Status</span><span className="text-sm font-medium text-green-600">{zone.status}</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}
