import { useState } from 'react'
import { Shield, Check } from 'lucide-react'
import { PageHeader, Button, Toast } from '../../components/ui'
import { ROLE_CONFIGS } from '../../config/roles'

export default function ManageRoles() {
  const roles = Object.values(ROLE_CONFIGS)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)

  const handleSave = () => {
    setToast({ message: 'Role configuration saved', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Manage Roles" description="Configure user roles and their capabilities" actions={
        <Button onClick={handleSave}><Check className="w-4 h-4" /> Save Changes</Button>
      } />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roles.map((role) => {
          const colorMap: Record<string, { bg: string; text: string }> = {
            purple: { bg: 'bg-purple-50', text: 'text-purple-600' },
            blue: { bg: 'bg-teal-50', text: 'text-teal-600' },
            teal: { bg: 'bg-teal-50', text: 'text-teal-600' },
            emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600' },
            orange: { bg: 'bg-orange-50', text: 'text-orange-600' },
          }
          const accentGrad: Record<string, string> = {
            purple: 'linear-gradient(to right, #a855f7, #8b5cf6)',
            blue: 'linear-gradient(to right, #0d9488, #14b8a6)',
            teal: 'linear-gradient(to right, #0d9488, #14b8a6)',
            emerald: 'linear-gradient(to right, #10b981, #14b8a6)',
            orange: 'linear-gradient(to right, #f97316, #fbbf24)',
          }
          const colors = colorMap[role.color] || colorMap.emerald
          return (
          <div key={role.id} className="panel-card p-5 sm:p-6 relative overflow-hidden group">
            <div className="absolute top-0 inset-x-0 h-1 opacity-70 group-hover:opacity-100 transition-opacity" style={{ background: accentGrad[role.color] || accentGrad.emerald }} />
            <div className="flex items-center gap-3 mb-4 pt-1">
              <div className={`p-2.5 rounded-2xl ${colors.bg} ring-1 ring-black/5 shadow-sm`}>
                <Shield className={`w-5 h-5 ${colors.text}`} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 tracking-tight">{role.label}</h3>
                <p className="text-sm text-gray-500 leading-snug">{role.description}</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Features ({role.features.length})</p>
              {role.features.map((f) => (
                <label key={f.id} className="flex items-center gap-2.5 text-sm text-gray-700 py-1 px-2 -mx-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <input type="checkbox" defaultChecked className="rounded-md border-gray-300 text-primary-600 focus:ring-primary-500/20" />
                  {f.label}
                </label>
              ))}
            </div>
          </div>
        )})}
      </div>
    </div>
  )
}
