import { useState } from 'react'
import { Download, FileText } from 'lucide-react'
import { PageHeader, Button, Select, Toast } from '../../components/ui'
import { getSystemReports, addSystemReport } from '../../data/dataStore'

const reportTypes = [
  { value: 'system-overview', label: 'System Overview Report' },
  { value: 'user-activity', label: 'User Activity Report' },
  { value: 'infrastructure', label: 'Infrastructure Summary' },
  { value: 'security-audit', label: 'Security Audit Report' },
  { value: 'capacity', label: 'Capacity Utilization Report' },
]

export default function SystemReports() {
  const [reports, setReports] = useState(getSystemReports)
  const [reportType, setReportType] = useState('system-overview')
  const [dateRange, setDateRange] = useState('30')
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)
  const [generating, setGenerating] = useState(false)

  const refresh = () => setReports(getSystemReports())

  const handleGenerate = () => {
    setGenerating(true)
    setTimeout(() => {
      const label = reportTypes.find((r) => r.value === reportType)?.label || 'Report'
      addSystemReport({
        title: label,
        date: new Date().toISOString().split('T')[0],
        size: `${(1 + Math.random() * 3).toFixed(1)} MB`,
        category: 'system',
      })
      refresh()
      setGenerating(false)
      setToast({ message: `${label} generated successfully`, type: 'success' })
    }, 1500)
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="System Reports" description="Generate system-wide reports" />

      <div className="panel-card p-4 sm:p-6 w-full max-w-xl space-y-4">
        <Select label="Report Type" value={reportType} onChange={(e) => setReportType(e.target.value)} options={reportTypes} />
        <Select label="Date Range" value={dateRange} onChange={(e) => setDateRange(e.target.value)} options={[
          { value: '7', label: 'Last 7 days' },
          { value: '30', label: 'Last 30 days' },
          { value: '90', label: 'Last 90 days' },
          { value: '365', label: 'Last year' },
        ]} />
        <div className="flex flex-col sm:flex-row flex-wrap gap-2 pt-2">
          <Button onClick={handleGenerate} disabled={generating} className="w-full sm:w-auto">
            <FileText className="w-4 h-4" /> {generating ? 'Generating...' : 'Generate Report'}
          </Button>
          <Button variant="secondary" className="w-full sm:w-auto"><Download className="w-4 h-4" /> Export PDF</Button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {reports.map((report) => (
          <div key={report.id} className="panel-card p-4 flex items-center justify-between gap-3 min-w-0">
            <div className="min-w-0 flex-1">
              <p className="font-medium text-gray-900 text-sm">{report.title}</p>
              <p className="text-xs text-gray-500">{report.date} · {report.size}</p>
            </div>
            <Button variant="ghost" size="sm"><Download className="w-4 h-4" /></Button>
          </div>
        ))}
      </div>
    </div>
  )
}
