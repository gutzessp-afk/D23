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
 * Ante un 401 limpia la sesión y avisa a AuthContext para volver al login.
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

  const response = await fetch(`/api${path}`, { ...options, headers })
  const data = await response.json().catch(() => null)

  if (response.status === 401 && !skipAuth) {
    clearStoredSession()
    window.dispatchEvent(new Event('auth:unauthorized'))
  }

  if (!response.ok) {
    const error = new Error(data?.message || 'Error del servidor')
    error.status = response.status
    throw error
  }

  return data
}
