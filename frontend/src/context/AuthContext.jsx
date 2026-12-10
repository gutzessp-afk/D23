import { createContext, useContext, useEffect, useMemo, useState } from 'react'

import {
  apiFetch,
  clearStoredSession,
  getStoredToken,
  getStoredUser,
  storeSession,
} from '../services/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken())
  const [user, setUser] = useState(() => getStoredUser())
  // true cuando el servidor respondió 401 con una sesión abierta (token vencido)
  const [sessionExpired, setSessionExpired] = useState(false)

  useEffect(() => {
    function handleUnauthorized() {
      setToken(null)
      setUser(null)
      setSessionExpired(true)
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
  }, [])

  async function login(email, password) {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      skipAuth: true,
    })

    storeSession(data.token, data.user)
    setToken(data.token)
    setUser(data.user)
    setSessionExpired(false)

    return data
  }

  function logout() {
    clearStoredSession()
    setToken(null)
    setUser(null)
    setSessionExpired(false)
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      isAdmin: user?.role === 'admin',
      sessionExpired,
      login,
      logout,
    }),
    [token, user, sessionExpired],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// El hook vive junto a su proveedor; es la forma de uso recomendada en el proyecto.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }

  return context
}
