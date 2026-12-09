// Cliente del API de D23.
// En desarrollo Vite redirige /api al backend (ver vite.config.js), así que
// por defecto no hace falta configurar nada. VITE_API_URL solo se usa si el
// backend vive en otra dirección.
const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')

const TOKEN_KEY = 'd23.token'
const USER_KEY = 'd23.user'

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function storeSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function clearStoredSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

/**
 * Petición al API con el token adjunto automáticamente.
 * Ante un 401 limpia la sesión y avisa a AuthContext para volver al login
 * con el mensaje "Tu sesión expiró" (RF-06).
 * Los errores llevan `status` y, si el backend lo manda, `field` (RF-13).
 */
export async function apiFetch(path, { skipAuth = false, ...options } = {}) {
  const headers = new Headers(options.headers)

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const token = getStoredToken()

  if (!skipAuth && token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers })
  const data = response.status === 204 ? null : await response.json().catch(() => null)

  if (response.status === 401 && !skipAuth && token) {
    clearStoredSession()
    window.dispatchEvent(new Event('auth:unauthorized'))
  }

  if (!response.ok) {
    const error = new Error(data?.message || `Error HTTP ${response.status}`)
    error.status = response.status
    error.field = data?.field
    throw error
  }

  return data
}

export default apiFetch
