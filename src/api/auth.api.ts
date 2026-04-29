import { delay, USE_MOCKS, request } from './client'
import { pickRandomUser } from './mocks/users.mock'
import type { LoginPayload, User } from './types'

const SESSION_KEY = 'bioh_session'

export async function login(payload: LoginPayload): Promise<User> {
  if (USE_MOCKS) {
    await delay()
    if (!payload.email || !payload.password) {
      throw new Error('Credenciales requeridas')
    }
    const user = pickRandomUser()
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    return user
  }
  const user = await request<User>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  return user
}

export async function logout(): Promise<void> {
  if (USE_MOCKS) {
    await delay(120)
    localStorage.removeItem(SESSION_KEY)
    return
  }
  await request<void>('/auth/logout', { method: 'POST' })
  localStorage.removeItem(SESSION_KEY)
}

export function getCurrentUser(): User | null {
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}
