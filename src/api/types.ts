// Tipos compartidos entre la capa API y la UI.
// Cuando llegue el backend real, estos tipos deben coincidir con los DTOs.

export type Role =
  | 'Responsable Sanitario'
  | 'Coordinador de Farmacovigilancia'
  | 'Analista de Quejas'
  | 'Director de Calidad'
  | 'Especialista en Atención al Cliente'

export interface User {
  id: string
  nombre: string
  email: string
  rol: Role
  avatarUrl?: string
}

export type EstatusQueja = 'PENDIENTE' | 'EN_PROCESO' | 'RESUELTO'
export type Dictamen = 'PROCEDE' | 'NO_PROCEDE'

export type FormaFarmaceutica =
  | 'Cápsulas'
  | 'Comprimidos'
  | 'Cremas'
  | 'Gotas sublinguales'
  | 'Tabletas sublinguales'
  | 'Jarabe'

export interface Queja {
  id: number
  nombreMedico: string
  fechaIngreso: string
  estatus: EstatusQueja
  dictamen: Dictamen
  formaFarmaceutica: FormaFarmaceutica
  motivo: string
  documentoUrl?: string
}

export type CategoriaSugerencia =
  | 'Servicio'
  | 'Producto'
  | 'Atención'
  | 'Empaque'
  | 'Distribución'

export interface Sugerencia {
  id: number
  nombre: string
  fechaIngreso: string
  sugerencia: string
  categoria: CategoriaSugerencia
  documentoUrl?: string
}

export interface ChartSlice {
  name: string
  value: number
}

export interface DashboardStats {
  totalQuejas: number
  tiempoPromedioResolucionHoras: number
  porcentajeProcede: number
  resueltasMes: number
  dictamen: ChartSlice[]
  formaFarmaceutica: ChartSlice[]
  motivo: ChartSlice[]
  devoluciones: ChartSlice[]
  departamentos: ChartSlice[]
}

export interface LoginPayload {
  email: string
  password: string
}

export interface ListParams {
  search?: string
  page?: number
  pageSize?: number
}
