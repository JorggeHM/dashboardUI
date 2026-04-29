import { useContext } from 'react'
import { ViewportContext } from '../context/ViewportContext'

export function useViewport() {
  const ctx = useContext(ViewportContext)
  if (!ctx) throw new Error('useViewport must be used within ViewportProvider')
  return ctx
}
