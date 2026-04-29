import { useEffect, useState } from 'react'
import * as sugerenciasApi from '@api/sugerencias.api'
import type { Sugerencia } from '@api/types'

export function useSugerencias(search = '') {
  const [data, setData] = useState<Sugerencia[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    sugerenciasApi
      .listSugerencias({ search })
      .then((res) => {
        if (!cancelled) setData(res)
      })
      .catch((e: unknown) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Error')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [search])

  return { data, loading, error }
}
