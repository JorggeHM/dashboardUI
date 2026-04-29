import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'

// Detectado del ancho real del navegador. Usado por las páginas para conmutar
// entre tabla (desktop/tablet) y tarjetas tipo Gmail (móvil).
export type EffectiveDevice = 'desktop' | 'tablet' | 'mobile'

interface ViewportContextValue {
  effectiveDevice: EffectiveDevice
  sidebarOpen: boolean
  setSidebarOpen: (v: boolean) => void
  toggleSidebar: () => void
}

export const ViewportContext = createContext<ViewportContextValue | undefined>(
  undefined,
)

function detectDevice(): EffectiveDevice {
  if (typeof window === 'undefined') return 'desktop'
  const w = window.innerWidth
  if (w < 768) return 'mobile'
  if (w < 1024) return 'tablet'
  return 'desktop'
}

export function ViewportProvider({ children }: { children: ReactNode }) {
  const [effectiveDevice, setEffectiveDevice] = useState<EffectiveDevice>(
    detectDevice(),
  )
  // sidebarOpen=true → expandido (240px). false → rail con solo iconos (72px).
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true)

  useEffect(() => {
    const onResize = () => setEffectiveDevice(detectDevice())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const toggleSidebar = useCallback(() => setSidebarOpen((v) => !v), [])

  const value = useMemo<ViewportContextValue>(
    () => ({
      effectiveDevice,
      sidebarOpen,
      setSidebarOpen,
      toggleSidebar,
    }),
    [effectiveDevice, sidebarOpen, toggleSidebar],
  )

  return (
    <ViewportContext.Provider value={value}>
      {children}
    </ViewportContext.Provider>
  )
}
