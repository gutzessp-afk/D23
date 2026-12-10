import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import fondo from '../assets/Distrito 23 Neon Streetwear Showroom.png'
import logo from '../assets/logo-d23.jpeg'
import { useAuth } from '../context/AuthContext.jsx'
import './Login.css'

// Formato básico de correo: texto@texto.dominio
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* ---------- Datos de la decoración ---------- */

// Chips flotantes del lado derecho
const CHIPS = [
  'Nuevo drop · Hoodies',
  'Edición limitada · 23 piezas',
  'Envíos a todo México',
]

// Frases de la cinta inferior (se separan con ✦ turquesa)
const FRASES_CINTA = [
  'Distrito 23',
  'Streetwear',
  'Viste la calle',
  'Edición limitada',
  'Hecho en el barrio',
]

// Partículas de luz: posición horizontal, tamaño, opacidad, duración y retraso
const PARTICULAS = [
  [4, 2, 0.35, 14, 0], [12, 3, 0.25, 18, 3], [20, 2, 0.45, 12, 6],
  [28, 3, 0.3, 16, 1.5], [36, 2, 0.5, 20, 8], [44, 2, 0.2, 13, 4.5],
  [52, 3, 0.4, 17, 10], [60, 2, 0.3, 15, 2], [68, 3, 0.45, 19, 7],
  [76, 2, 0.25, 12, 11], [84, 3, 0.35, 18, 5], [92, 2, 0.5, 14, 9],
  [16, 2, 0.3, 20, 13], [72, 2, 0.4, 16, 14.5],
]

/* ---------- Iconos SVG en línea (sin librerías) ---------- */

function IconoInstagram() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconoTikTok() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M16.6 3c.4 2.2 1.9 3.8 4.1 4v3.1c-1.5 0-2.9-.4-4.1-1.2v6.3a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.2a2.9 2.9 0 1 0 2 2.7V3h3Z" />
    </svg>
  )
}

function IconoFacebook() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />
    </svg>
  )
}

function IconoCorreo() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function IconoCandado() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  )
}

function IconoOjo({ tachado }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {tachado ? <path d="M4 4l16 16" /> : null}
    </svg>
  )
}

function IconoAlerta() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 7v6M12 17h.01" />
    </svg>
  )
}

export default function Login() {
  const { isAuthenticated, login, sessionExpired } = useAuth()
  const navigate = useNavigate()

  // Estado del formulario
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mostrarContrasena, setMostrarContrasena] = useState(false)
  // RF-06: si la sesión venció, se avisa al volver al login
  const [error, setError] = useState(sessionExpired ? 'Tu sesión expiró' : '')
  // Cambia en cada error para repetir la animación "shake" aunque el texto sea igual
  const [errorId, setErrorId] = useState(0)
  const [cargando, setCargando] = useState(false)

  // Si ya hay sesión, no tiene sentido mostrar el login
  if (isAuthenticated) {
    return <Navigate to="/admin" replace />
  }

  function mostrarError(mensaje) {
    setError(mensaje)
    setErrorId((id) => id + 1)
  }

  // Valida en el cliente antes de llamar al servidor.
  // Devuelve el mensaje de error o una cadena vacía si todo está bien.
  function validar() {
    // RF-01: se indica qué dato falta
    if (!correo.trim() && !contrasena) {
      return 'Ingresa tu correo y tu contraseña'
    }

    if (!correo.trim()) {
      return 'Ingresa tu correo'
    }

    if (!contrasena) {
      return 'Ingresa tu contraseña'
    }

    if (!EMAIL_PATTERN.test(correo.trim())) {
      return 'Correo no válido'
    }

    return ''
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const errorValidacion = validar()
    if (errorValidacion) {
      mostrarError(errorValidacion)
      return
    }

    setError('')
    setCargando(true)

    try {
      // POST /api/auth/login a través de AuthContext → services/api.js
      await login(correo.trim(), contrasena)
      navigate('/admin', { replace: true })
    } catch (requestError) {
      // 401 = credenciales inválidas: mensaje amigable para el usuario.
      // Cualquier otro error muestra el mensaje del servidor.
      if (requestError.status === 401) {
        mostrarError('Correo o contraseña incorrectos')
      } else {
        mostrarError(requestError.message || 'Error del servidor')
      }
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="login-page">
      {/* Foto de la tienda como fondo (capa propia para poder animar el zoom) */}
      <div
        className="login-bg"
        style={{ backgroundImage: `url(${fondo})` }}
        role="img"
        aria-label="Showroom de Distrito 23 con el logo iluminado en la pared"
      />
      {/* Capa oscura con degradado: el formulario se lee y el logo sigue visible */}
      <div className="login-overlay" aria-hidden="true" />

      {/* Tarjeta del formulario (efecto vidrio) */}
      <section className="login-card" aria-labelledby="login-title">
        <img className="login-logo" src={logo} alt="Distrito 23" />

        <span className="login-badge">Acceso admin</span>
        <h1 id="login-title" className="login-title">
          Bienvenido de vuelta
        </h1>
        <p className="login-subtitle">
          Entra para gestionar el catálogo de Distrito 23
        </p>

        {/* noValidate: usamos nuestras propias validaciones y mensajes */}
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="login-field">
            <label className="login-label" htmlFor="correo">
              Correo
            </label>
            <div className="login-input-wrap">
              <span className="login-icon">
                <IconoCorreo />
              </span>
              <input
                id="correo"
                className="login-input"
                type="email"
                name="email"
                placeholder="correo@d23.com"
                autoComplete="off"
                value={correo}
                onChange={(event) => setCorreo(event.target.value)}
                disabled={cargando}
              />
            </div>
          </div>

          <div className="login-field">
            <label className="login-label" htmlFor="contrasena">
              Contraseña
            </label>
            <div className="login-input-wrap">
              <span className="login-icon">
                <IconoCandado />
              </span>
              <input
                id="contrasena"
                className="login-input login-input--password"
                type={mostrarContrasena ? 'text' : 'password'}
                name="password"
                placeholder="Tu contraseña"
                autoComplete="current-password"
                value={contrasena}
                onChange={(event) => setContrasena(event.target.value)}
                disabled={cargando}
              />
              {/* Botón de ojo para mostrar u ocultar la contraseña */}
              <button
                type="button"
                className="login-toggle"
                onClick={() => setMostrarContrasena((valor) => !valor)}
                aria-label={mostrarContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                aria-pressed={mostrarContrasena}
                disabled={cargando}
              >
                <IconoOjo tachado={mostrarContrasena} />
              </button>
            </div>
          </div>

          {/* Zona de error, siempre arriba del botón */}
          {error ? (
            <p key={errorId} className="login-error" role="alert">
              <IconoAlerta />
              <span>{error}</span>
            </p>
          ) : null}

          <button className="login-submit" type="submit" disabled={cargando}>
            {cargando ? (
              <>
                <span className="login-spinner" aria-hidden="true" />
                Entrando...
              </>
            ) : (
              <>
                Entrar
                <span className="login-arrow" aria-hidden="true">
                  →
                </span>
              </>
            )}
          </button>
        </form>

        <Link to="/" className="login-back">
          ← Volver al catálogo
        </Link>
      </section>

      {/* ===== Decoración (no interactiva salvo las redes) ===== */}

      {/* Marco tipo visor: esquinas en "L" */}
      <div className="deco-frame" aria-hidden="true">
        <span className="deco-corner deco-corner--tl" />
        <span className="deco-corner deco-corner--tr" />
        <span className="deco-corner deco-corner--bl" />
        <span className="deco-corner deco-corner--br" />
      </div>

      <p className="deco-live" aria-hidden="true">
        <span className="deco-live-dot">●</span> En vivo · Drop 001
      </p>

      {/* Partículas de luz que suben por la derecha */}
      <div className="deco-particles" aria-hidden="true">
        {PARTICULAS.map(([x, tam, opacidad, duracion, retraso], i) => (
          <span
            key={i}
            style={{
              '--x': `${x}%`,
              '--size': `${tam}px`,
              '--o': opacidad,
              '--dur': `${duracion}s`,
              '--delay': `${retraso}s`,
            }}
          />
        ))}
      </div>

      {/* Chips flotantes de vidrio */}
      {CHIPS.map((texto, i) => (
        <span key={texto} className={`deco-chip deco-chip--${i + 1}`} aria-hidden="true">
          {texto}
        </span>
      ))}

      {/* Redes sociales (únicos elementos decorativos interactivos) */}
      <nav className="deco-social" aria-label="Redes sociales">
        <a href="#" aria-label="Instagram de Distrito 23">
          <IconoInstagram />
        </a>
        <a href="#" aria-label="TikTok de Distrito 23">
          <IconoTikTok />
        </a>
        <a href="#" aria-label="Facebook de Distrito 23">
          <IconoFacebook />
        </a>
      </nav>

      {/* Detalles de calle, justo encima de la cinta */}
      <p className="login-tag" aria-hidden="true">
        Distrito 23 · Streetwear · Est. 2026
      </p>
      <footer className="login-footer">© 2026 Distrito 23 · Team D23</footer>

      {/* Cinta inferior en movimiento (dos copias para el bucle) */}
      <div className="deco-ticker" aria-hidden="true">
        <div className="deco-ticker-track">
          {[0, 1].map((copia) => (
            <span key={copia} className="deco-ticker-group">
              {[...FRASES_CINTA, ...FRASES_CINTA].map((frase, i) => (
                <span key={i}>
                  {frase} <span className="deco-ticker-star">✦</span>{' '}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </main>
  )
}
