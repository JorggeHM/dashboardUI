// Cliente HTTP base. Hoy retorna mocks; mañana se sustituye por fetch real.
//
// Para conectar al backend real:
// 1. Define VITE_API_URL en .env.
// 2. Reemplaza el cuerpo de cada *.api.ts para llamar a request<T>(path).
// 3. Elimina los imports de ./mocks/*.

const BASE_URL = import.meta.env.VITE_API_URL ?? ''

export const USE_MOCKS = !BASE_URL

const SIMULATED_LATENCY_MS = 280

export const delay = (ms = SIMULATED_LATENCY_MS): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms))

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
    this.name = 'ApiError'
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (USE_MOCKS) {
    throw new ApiError(
      `request("${path}") fue llamado sin VITE_API_URL configurada. Usa los mocks o define VITE_API_URL.`,
      500,
    )
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    credentials: 'include',
    ...init,
  })

  if (!res.ok) {
    throw new ApiError(`Request failed: ${res.status}`, res.status)
  }

  return (await res.json()) as T
}
