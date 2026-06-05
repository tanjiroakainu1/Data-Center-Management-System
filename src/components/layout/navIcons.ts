import type { ComponentType } from 'react'
import {
  Users, Shield, Settings, Key, Server, BarChart3, Database,
  Activity, Layers, Zap, CheckCircle, TrendingUp, FileText,
  HeartPulse, HardDrive, Network, Calendar, Clock,
  Wrench, Search, RefreshCw, ClipboardList, Thermometer, Cpu, Send,
  LayoutDashboard,
} from 'lucide-react'

export const navIconMap: Record<string, ComponentType<{ className?: string }>> = {
  Users, Shield, Settings, Key, Server, BarChart3, Database,
  Activity, Layers, Zap, CheckCircle, TrendingUp, FileText,
  HeartPulse, HardDrive, Network, Calendar, Clock,
  Wrench, Search, RefreshCw, ClipboardList, Thermometer, Cpu, Send,
  LayoutDashboard,
}

export const roleAccent: Record<string, string> = {
  purple: 'from-purple-600 to-purple-700',
  blue: 'from-teal-600 to-teal-700',
  teal: 'from-teal-600 to-teal-700',
  emerald: 'from-emerald-600 to-emerald-700',
  orange: 'from-orange-500 to-orange-600',
}

export const roleAccentRing: Record<string, string> = {
  purple: 'ring-purple-500/30',
  blue: 'ring-teal-500/30',
  teal: 'ring-teal-500/30',
  emerald: 'ring-emerald-500/30',
  orange: 'ring-orange-500/30',
}

export const roleActiveNav: Record<string, string> = {
  purple: 'bg-gradient-to-r from-purple-600/90 to-purple-700/90',
  blue: 'bg-gradient-to-r from-teal-600/90 to-teal-700/90',
  teal: 'bg-gradient-to-r from-teal-600/90 to-teal-700/90',
  emerald: 'bg-gradient-to-r from-emerald-600/90 to-emerald-700/90',
  orange: 'bg-gradient-to-r from-orange-500/90 to-orange-600/90',
}

export const SIDEBAR_WIDTH = 'w-72'
