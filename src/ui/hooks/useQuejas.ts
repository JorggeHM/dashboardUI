import { useEffect, useState } from 'react'
import * as quejasApi from '@api/quejas.api'
import type { Queja } from '@api/types'

export function useQuejas(search = '') {
  const [data, setData] = useState<Queja[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    quejasApi
      .listQuejas({ search })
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
