import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHeader, SectionCard, DataTable, StatusBadge, Button, Modal, Input, Select, Toast, TableActions, ConfirmDialog, SearchInput } from '../../components/ui'
import { getPublicUsers, createUser, updateUser, deleteUser } from '../../data/userStore'
import type { User, UserRole } from '../../types'

export default function ManageUsers() {
  const [users, setUsers] = useState(getPublicUsers)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [form, setForm] = useState({ name: '', email: '', role: 'technician', status: 'active', password: 'password123' })

  const refreshUsers = () => setUsers(getPublicUsers())

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  )

  const openCreate = () => {
    setEditingUser(null)
    setForm({ name: '', email: '', role: 'technician', status: 'active', password: 'password123' })
    setModalOpen(true)
  }

  const openEdit = (user: User) => {
    setEditingUser(user)
    setForm({ name: user.name, email: user.email, role: user.role, status: user.status, password: '' })
    setModalOpen(true)
  }

  const handleSave = () => {
    if (!form.name || !form.email) return

    if (editingUser) {
      updateUser(editingUser.id, {
        name: form.name,
        email: form.email,
        role: form.role as UserRole,
        status: form.status as User['status'],
        ...(form.password ? { password: form.password } : {}),
      })
      setToast({ message: 'User updated successfully', type: 'success' })
    } else {
      createUser({
        name: form.name,
        email: form.email,
        role: form.role as UserRole,
        status: form.status as User['status'],
        password: form.password || 'password123',
      })
      setToast({ message: 'User created successfully', type: 'success' })
    }

    refreshUsers()
    setModalOpen(false)
  }

  const handleDelete = () => {
    if (!deleteId) return
    deleteUser(deleteId)
    refreshUsers()
    setToast({ message: 'User deleted', type: 'success' })
    setDeleteId(null)
  }

  const toggleStatus = (id: string) => {
    const target = users.find((u) => u.id === id)
    if (!target) return
    updateUser(id, { status: target.status === 'active' ? 'inactive' : 'active' })
    refreshUsers()
    setToast({ message: 'User status updated', type: 'success' })
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <PageHeader title="Manage Users" description="Manage all users and accounts" actions={
        <Button onClick={openCreate}><Plus className="w-4 h-4" /> Add User</Button>
      } />

      <div className="mb-5">
        <SearchInput value={search} onChange={setSearch} placeholder="Search users by name or email..." />
      </div>

      <SectionCard title={`Users (${filtered.length})`} icon={<Plus className="w-4 h-4 text-primary-600" />}>
        <DataTable
          data={filtered}
          keyField="id"
          columns={[
            { key: 'name', label: 'Name', render: (u) => <span className="font-medium text-gray-900">{u.name}</span> },
            { key: 'email', label: 'Email' },
            { key: 'role', label: 'Role', render: (u) => <span className="capitalize text-gray-600">{u.role.replace(/-/g, ' ')}</span> },
            { key: 'status', label: 'Status', render: (u) => <StatusBadge status={u.status} /> },
            { key: 'lastLogin', label: 'Last Login', render: (u) => <span className="text-gray-500 text-xs">{u.lastLogin || '—'}</span> },
          ]}
          actions={(u) => (
            <div className="flex flex-wrap gap-0.5 sm:gap-1 justify-end items-center">
              <Button variant="ghost" size="sm" className="px-2 sm:px-3 text-xs" onClick={() => toggleStatus(u.id)}>
                <span className="hidden sm:inline">{u.status === 'active' ? 'Deactivate' : 'Activate'}</span>
                <span className="sm:hidden">{u.status === 'active' ? 'Off' : 'On'}</span>
              </Button>
              <TableActions
                onEdit={() => openEdit(u)}
                onDelete={() => { setDeleteId(u.id); setConfirmOpen(true) }}
              />
            </div>
          )}
        />
      </SectionCard>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingUser ? 'Edit User' : 'Create User'}>
        <div className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Select label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} options={[
            { value: 'super-admin', label: 'Super Admin' },
            { value: 'data-center-manager', label: 'Data Center Manager' },
            { value: 'system-administrator', label: 'System Administrator' },
            { value: 'technician', label: 'Technician' },
          ]} />
          <Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} options={[
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
          ]} />
          <Input
            label={editingUser ? 'New Password (leave blank to keep)' : 'Password'}
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder={editingUser ? 'Optional' : 'Default: password123'}
          />
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2 border-t border-gray-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingUser ? 'Save Changes' : 'Create User'}</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => { setConfirmOpen(false); setDeleteId(null) }}
        onConfirm={handleDelete}
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone."
      />
    </div>
  )
}
