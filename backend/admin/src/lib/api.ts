const API_BASE = import.meta.env.VITE_API_BASE || ''

function token() {
  return localStorage.getItem('wildpath-admin-token') || ''
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (!headers.has('Content-Type') && init.body) headers.set('Content-Type', 'application/json')
  const t = token()
  if (t) headers.set('Authorization', `Bearer ${t}`)

  const res = await fetch(`${API_BASE}${path}`, { ...init, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
  return data as T
}

export function setToken(value: string | null) {
  if (value) localStorage.setItem('wildpath-admin-token', value)
  else localStorage.removeItem('wildpath-admin-token')
}

export function getToken() {
  return token()
}
