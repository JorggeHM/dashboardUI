import { delay, USE_MOCKS, request } from './client'
import { mockDashboardStats } from './mocks/stats.mock'
import type { DashboardStats } from './types'

export async function getDashboardStats(): Promise<DashboardStats> {
  if (USE_MOCKS) {
    await delay()
    return mockDashboardStats
  }
  return request<DashboardStats>('/stats/dashboard')
}
