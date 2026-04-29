import { delay, USE_MOCKS, request } from './client'
import { mockQuejas } from './mocks/quejas.mock'
import type { ListParams, Queja } from './types'

export async function listQuejas(params: ListParams = {}): Promise<Queja[]> {
  if (USE_MOCKS) {
    await delay()
    let result = [...mockQuejas]
    if (params.search) {
      const q = params.search.toLowerCase().trim()
      result = result.filter((x) => x.nombreMedico.toLowerCase().includes(q))
    }
    return result
  }
  const url = new URL('/quejas', 'http://placeholder')
  if (params.search) url.searchParams.set('search', params.search)
  return request<Queja[]>(url.pathname + url.search)
}

export async function getQueja(id: number): Promise<Queja | null> {
  if (USE_MOCKS) {
    await delay(150)
    return mockQuejas.find((x) => x.id === id) ?? null
  }
  return request<Queja>(`/quejas/${id}`)
}
