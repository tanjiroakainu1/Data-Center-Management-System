import { useState, lazy, Suspense } from 'react'
import { FileText, Download, BarChart3, Loader2 } from 'lucide-react'
import { PageHeader, Button, Select, Toast, SectionCard, StatCard } from '../../components/ui'
import { getOperationalReports, addOperationalReport, getAlerts, getMaintenanceTasks } from '../../data/dataStore'

const OperationalCharts = lazy(() =>
  import('./OperationalCharts').then((m) => ({ default: m.OperationalCharts })),
)

export default function OperationalReports() {
  const [reports, setReports] = useState(getOperationalReports)
  const [reportType, setReportType] = useState('daily-ops')
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)
  const [generating, setGenerating] = useState(false)

  const alerts = getAlerts()
  const tasks = getMaintenanceTasks()
  const openTasks = tasks.filter((t) => t.status !== 'completed').length
  const activeAlerts = alerts.filter((a) => !a.acknowledged).length

  const refresh = () => setReports(getOperationalReports())

  const reportLabels: Record<string, string> = {
    'daily-ops': 'Daily Operations Summary',
    'weekly-ops': 'Weekly Operations Report',
    'rack-utilization': 'Rack Utilization Report',
    'maintenance-summary': 'Maintenance Summary',
    'incident-log': 'Incident Log Report',
  }

  const generate = () => {
    setGenerating(true)
    setTimeout(() => {
      addOperationalReport({
        title: reportLabels[reportType] || 'Operational Report',
        date: new Date().toISOString().split('T')[0],
        size: `${(0.8 + Math.random() * 2).toFixed(1)} MB`,
        category: 'operational',
      })
      refresh()
      setGenerating(false)
      setToast({ message: 'Operational report generated with latest chart snapshots', type: 'success' })
    }, 1200)
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <PageHeader
        title="Operational Reports"
        description="Live analytics dashboards and operational report generation for the data center"
        actions={
          <Button variant="secondary" className="hidden sm:inline-flex">
            <BarChart3 className="w-4 h-4" /> {reports.length} Reports
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <StatCard title="Generated Reports" value={reports.length} icon={<FileText className="w-5 h-5" />} color="blue" />
        <StatCard title="Open Maintenance" value={openTasks} icon={<BarChart3 className="w-5 h-5" />} color="orange" />
        <StatCard title="Active Alerts" value={activeAlerts} icon={<FileText className="w-5 h-5" />} color="red" />
        <StatCard title="Latest Report" value={reports[0]?.date || '—'} subtitle={reports[0]?.title} icon={<Download className="w-5 h-5" />} color="purple" />
      </div>

      {/* Charts — only on this page */}
      <Suspense fallback={
        <div className="panel-card p-12 flex flex-col items-center justify-center gap-3 mb-8">
          <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
          <p className="text-sm text-gray-500 font-medium">Loading analytics charts…</p>
        </div>
      }>
        <OperationalCharts />
      </Suspense>

      <div className="flex items-center gap-2 mb-4 sm:mb-5">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400 px-2">Generate & Export</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      </div>

      <div className="panel-card p-4 sm:p-6 w-full max-w-xl space-y-4 mb-6">
        <Select label="Report Type" value={reportType} onChange={(e) => setReportType(e.target.value)} options={[
          { value: 'daily-ops', label: 'Daily Operations Summary' },
          { value: 'weekly-ops', label: 'Weekly Operations Report' },
          { value: 'rack-utilization', label: 'Rack Utilization Report' },
          { value: 'maintenance-summary', label: 'Maintenance Summary' },
          { value: 'incident-log', label: 'Incident Log Report' },
        ]} />
        <div className="flex flex-col sm:flex-row flex-wrap gap-2">
          <Button onClick={generate} disabled={generating} className="w-full sm:w-auto">
            <FileText className="w-4 h-4" /> {generating ? 'Generating...' : 'Generate Report'}
          </Button>
          <Button variant="secondary" className="w-full sm:w-auto"><Download className="w-4 h-4" /> Export PDF</Button>
        </div>
      </div>

      <SectionCard title={`Report Archive (${reports.length})`} icon={<FileText className="w-4 h-4 text-primary-600" />}>
        <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {reports.map((report) => (
            <div key={report.id} className="panel-card p-4 flex items-center justify-between gap-3 min-w-0 hover:scale-[1.01] transition-transform">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 ring-1 ring-emerald-200/50 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-primary-600" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-semibold text-gray-900 block truncate">{report.title}</span>
                  <span className="text-xs text-gray-500">{report.date} · {report.size}</span>
                </div>
              </div>
              <Button variant="ghost" size="sm"><Download className="w-4 h-4" /></Button>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}
