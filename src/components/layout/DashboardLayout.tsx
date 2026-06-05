import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { DeveloperCredit } from './DeveloperCredit'

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div className="min-h-screen min-h-[100dvh] mesh-bg flex">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 lg:min-h-screen">
        <Header onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-4 sm:py-6 lg:py-8 page-content flex flex-col">
          <div className="flex-1">
            <Outlet />
          </div>
          <DeveloperCredit variant="footer" />
        </main>
      </div>
    </div>
  )
}
