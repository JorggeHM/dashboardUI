import { delay, USE_MOCKS, request } from './client'
import { mockSugerencias } from './mocks/sugerencias.mock'
import type { ListParams, Sugerencia } from './types'

export async function listSugerencias(
  params: ListParams = {},
): Promise<Sugerencia[]> {
  if (USE_MOCKS) {
    await delay()
    let result = [...mockSugerencias]
    if (params.search) {
      const q = params.search.toLowerCase().trim()
      result = result.filter(
        (x) =>
          x.nombre.toLowerCase().includes(q) ||
          x.sugerencia.toLowerCase().includes(q),
      )
    }
    return result
  }
  const url = new URL('/sugerencias', 'http://placeholder')
  if (params.search) url.searchParams.set('search', params.search)
  return request<Sugerencia[]>(url.pathname + url.search)
}

export async function getSugerencia(id: number): Promise<Sugerencia | null> {
  if (USE_MOCKS) {
    await delay(150)
    return mockSugerencias.find((x) => x.id === id) ?? null
  }
  return request<Sugerencia>(`/sugerencias/${id}`)
}
