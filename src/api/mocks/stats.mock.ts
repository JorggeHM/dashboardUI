import type { DashboardStats } from '../types'
import { mockQuejas } from './quejas.mock'

function countBy<T, K extends string>(
  list: T[],
  picker: (x: T) => K,
): { name: string; value: number }[] {
  const acc = new Map<string, number>()
  for (const item of list) {
    const key = picker(item)
    acc.set(key, (acc.get(key) ?? 0) + 1)
  }
  return Array.from(acc.entries()).map(([name, value]) => ({ name, value }))
}

const dictamenSlices = countBy(mockQuejas, (q) =>
  q.dictamen === 'PROCEDE' ? 'Procede' : 'No procede',
)

const formaSlices = countBy(mockQuejas, (q) => q.formaFarmaceutica)

const motivoSlices = (() => {
  // agrupar motivos largos en categorías abreviadas para el pie
  const buckets = mockQuejas.reduce<Record<string, number>>((acc, q) => {
    const m = q.motivo
    const key =
      m.length > 35 ? m.slice(0, 32).trim() + '…' : m
    acc[key] = (acc[key] ?? 0) + 1
    return acc
  }, {})
  return Object.entries(buckets).map(([name, value]) => ({ name, value }))
})()

const devolucionesSlices = [
  { name: 'Procede', value: Math.round(mockQuejas.length * 0.78) },
  { name: 'No procede', value: Math.round(mockQuejas.length * 0.22) },
]

const procedeCount = mockQuejas.filter((q) => q.dictamen === 'PROCEDE').length
const porcentajeProcede = Math.round((procedeCount / mockQuejas.length) * 100)

export const mockDashboardStats: DashboardStats = {
  totalQuejas: mockQuejas.length,
  tiempoPromedioResolucionHoras: 93,
  porcentajeProcede,
  resueltasMes: mockQuejas.filter((q) => q.estatus === 'RESUELTO').length,
  dictamen: dictamenSlices,
  formaFarmaceutica: formaSlices,
  motivo: motivoSlices,
  devoluciones: devolucionesSlices,
}
