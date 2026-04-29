import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from '@ui/components/Navbar'
import Sidebar from '@ui/components/Sidebar'
import { useViewport } from '@ui/hooks/useViewport'

export default function AppLayout() {
  const { effectiveDevice, setSidebarOpen } = useViewport()

  // Cuando entras a vista móvil real, cierra el sidebar inline para liberar espacio.
  useEffect(() => {
    if (effectiveDevice === 'mobile') {
      setSidebarOpen(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveDevice])

  return (
    <div className="flex min-h-screen flex-col bg-bioh-black-10">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="relative min-w-0 flex-1 overflow-x-clip">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
