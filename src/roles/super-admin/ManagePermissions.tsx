import { useState } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { PageHeader, DataTable, Button, Modal, Input, Textarea, Toast } from '../../components/ui'
import { getPermissions, addPermission, updatePermission, deletePermission } from '../../data/dataStore'
import type { Permission } from '../../types'

export default function ManagePermissions() {
  const [permissions, setPermissionsState] = useState(getPermissions)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Permission | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' } | null>(null)
  const [form, setForm] = useState({ name: '', module: '', description: '' })

  const refresh = () => setPermissionsState(getPermissions())

  const openCreate = () => {
    setEditing(null)
    setForm({ name: '', module: '', description: '' })
    setModalOpen(true)
  }

  const openEdit = (perm: Permission) => {
    setEditing(perm)
    setForm({ name: perm.name, module: perm.module, description: perm.description })
    setModalOpen(true)
  }

  const handleSave = () => {
    if (editing) {
      updatePermission(editing.id, form)
      setToast({ message: 'Permission updated', type: 'success' })
    } else {
      addPermission({ ...form, roles: [] })
      setToast({ message: 'Permission created', type: 'success' })
    }
    refresh()
    setModalOpen(false)
  }

  const handleDelete = (id: string) => {
    deletePermission(id)
    refresh()
    setToast({ message: 'Permission deleted', type: 'success' })
  }

  const toggleRole = (permId: string, role: string) => {
    const perm = permissions.find((p) => p.id === permId)
    if (!perm) return
    const roles = perm.roles.includes(role) ? perm.roles.filter((r) => r !== role) : [...perm.roles, role]
    updatePermission(permId, { roles })
    refresh()
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Manage Permissions" description="Configure system permissions" actions={
        <Button onClick={openCreate}><Plus className="w-4 h-4" /> Add Permission</Button>
      } />

      <DataTable
        data={permissions}
        keyField="id"
        columns={[
          { key: 'name', label: 'Permission' },
          { key: 'module', label: 'Module' },
          { key: 'description', label: 'Description' },
          { key: 'roles', label: 'Assigned Roles', render: (p) => (
            <div className="flex flex-wrap gap-1">
              {['super-admin', 'data-center-manager', 'system-administrator', 'technician'].map((role) => (
                <button
                  key={role}
                  onClick={() => toggleRole(p.id, role)}
                  className={`px-2 py-0.5 rounded text-xs ${p.roles.includes(role) ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-400'}`}
                >
                  {role.split('-')[0]}
                </button>
              ))}
            </div>
          )},
        ]}
        actions={(p) => (
          <div className="flex gap-1 justify-end">
            <Button variant="ghost" size="sm" onClick={() => openEdit(p)}><Edit className="w-3.5 h-3.5" /></Button>
            <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)}><Trash2 className="w-3.5 h-3.5 text-red-500" /></Button>
          </div>
        )}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Permission' : 'Create Permission'}>
        <div className="space-y-4">
          <Input label="Permission Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. user.create" />
          <Input label="Module" value={form.module} onChange={(e) => setForm({ ...form, module: e.target.value })} />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
