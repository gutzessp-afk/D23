import { useAuth } from '../context/AuthContext.jsx'
import './Admin.css'

export default function Admin() {
  const { user, logout } = useAuth()

  return (
    <div className="admin-page">
      <header className="admin-header">
        <span className="admin-logo">D23</span>

        <div className="admin-session">
          <span className="admin-email">{user?.email ?? 'Administrador'}</span>
          <button className="admin-logout" type="button" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="admin-main">
        <section className="admin-card">
          <span className="admin-kicker">Panel de administración</span>
          <h1>Bienvenido, administrador</h1>
          <p>
            La sesión está activa. La gestión de productos se habilitará en la siguiente
            fase del proyecto.
          </p>

          <div className="admin-status">
            <span className="admin-dot" aria-hidden="true" />
            Sesión iniciada como {user?.email ?? 'administrador'}
          </div>
        </section>
      </main>
    </div>
  )
}
