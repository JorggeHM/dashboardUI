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

// Distribución sintética por departamento médico (basada en id de queja
// para que sea determinista). Cardiología destaca como el departamento con
// más quejas — útil para el ranking.
function pickDepartamento(id: number): string {
  if (id <= 8) return 'Cardiología'
  if (id <= 14) return 'Pediatría'
  if (id <= 19) return 'Ginecología'
  if (id <= 23) return 'Endocrinología'
  if (id <= 26) return 'Dermatología'
  if (id <= 28) return 'Geriatría'
  return 'Oncología'
}

const departamentosSlices = countBy(mockQuejas, (q) => pickDepartamento(q.id))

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
  departamentos: departamentosSlices,
}
