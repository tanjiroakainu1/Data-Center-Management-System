import type { User, UserRole } from '../types'

export interface StoredUser extends User {
  password: string
}

const USERS_STORAGE_KEY = 'dcms_users'

export const DEFAULT_USERS: StoredUser[] = [
  { id: '1', name: 'Admin User', email: 'admin@dcms.local', password: 'admin123', role: 'super-admin', status: 'active', lastLogin: '2026-06-05 08:30' },
  { id: '2', name: 'Manager User', email: 'manager@dcms.local', password: 'manager123', role: 'data-center-manager', status: 'active', lastLogin: '2026-06-05 09:15' },
  { id: '3', name: 'SysAdmin User', email: 'sysadmin@dcms.local', password: 'sysadmin123', role: 'system-administrator', status: 'active', lastLogin: '2026-06-05 07:45' },
  { id: '4', name: 'Tech User', email: 'tech@dcms.local', password: 'tech123', role: 'technician', status: 'active', lastLogin: '2026-06-05 10:00' },
  { id: '5', name: 'John Smith', email: 'john@dcms.local', password: 'john123', role: 'technician', status: 'active', lastLogin: '2026-06-04 16:20' },
  { id: '6', name: 'Sarah Lee', email: 'sarah@dcms.local', password: 'sarah123', role: 'system-administrator', status: 'inactive', lastLogin: '2026-05-28 11:00' },
]

function loadStoredUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY)
    if (raw) return JSON.parse(raw) as StoredUser[]
  } catch {
    /* use defaults */
  }
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS))
  return [...DEFAULT_USERS]
}

function persistUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

export function toPublicUser(stored: StoredUser): User {
  const { password: _, ...user } = stored
  return user
}

export function getStoredUsers(): StoredUser[] {
  return loadStoredUsers()
}

export function getPublicUsers(): User[] {
  return getStoredUsers().map(toPublicUser)
}

export function getQuickAccessUsers(): StoredUser[] {
  const roles: UserRole[] = ['super-admin', 'data-center-manager', 'system-administrator', 'technician']
  const users = getStoredUsers()
  return roles
    .map((role) => users.find((u) => u.role === role && u.status === 'active'))
    .filter((u): u is StoredUser => u !== undefined)
}

export function authenticateUser(email: string, password: string): User | null {
  const stored = getStoredUsers().find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  )
  if (!stored) return null
  if (stored.status === 'inactive') return null

  const updated: StoredUser = { ...stored, lastLogin: new Date().toLocaleString() }
  const users = getStoredUsers().map((u) => (u.id === stored.id ? updated : u))
  persistUsers(users)
  return toPublicUser(updated)
}

export interface RegisterInput {
  name: string
  email: string
  password: string
  role: UserRole
}

export function registerUser(input: RegisterInput): { success: boolean; error?: string; user?: User } {
  const name = input.name.trim()
  const email = input.email.trim().toLowerCase()

  if (!name || !email || !input.password) {
    return { success: false, error: 'All fields are required' }
  }
  if (input.password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters' }
  }
  if (getStoredUsers().some((u) => u.email.toLowerCase() === email)) {
    return { success: false, error: 'An account with this email already exists' }
  }

  const newUser: StoredUser = {
    id: String(Date.now()),
    name,
    email,
    password: input.password,
    role: input.role,
    status: 'active',
    lastLogin: new Date().toLocaleString(),
  }

  persistUsers([...getStoredUsers(), newUser])
  return { success: true, user: toPublicUser(newUser) }
}

export function createUser(data: Omit<StoredUser, 'id' | 'lastLogin'>): User {
  const newUser: StoredUser = {
    ...data,
    id: String(Date.now()),
    lastLogin: undefined,
  }
  persistUsers([...getStoredUsers(), newUser])
  return toPublicUser(newUser)
}

export function updateUser(id: string, updates: Partial<Omit<StoredUser, 'id'>>): User | null {
  const users = getStoredUsers()
  const index = users.findIndex((u) => u.id === id)
  if (index === -1) return null

  users[index] = { ...users[index], ...updates }
  persistUsers(users)
  return toPublicUser(users[index])
}

export function deleteUser(id: string): boolean {
  const users = getStoredUsers()
  const filtered = users.filter((u) => u.id !== id)
  if (filtered.length === users.length) return false
  persistUsers(filtered)
  return true
}
