import { useEffect } from 'react';
import { Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';

import PrivateRoute from './components/PrivateRoute';
import { useAuth } from './context/AuthContext';

import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Coleccion from './pages/Coleccion';
import DetalleColeccion from './pages/DetalleColeccion';
import DetalleProducto from './pages/DetalleProducto';
import Login from './pages/Login';
import PanelAdmin from './pages/PanelAdmin';
import ProductNew from './pages/Admin/ProductNew';
import ProductEdit from './pages/Admin/ProductEdit';

import logo from './assets/logo-d23.jpeg';

import './Navigation.css';
import './pages/Coleccion.css';

function App() {

  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  // La pantalla de login tiene su propio diseño a pantalla completa
  const hideNavbar = location.pathname === '/login';

  function goToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // RF-06: cerrar sesión borra el token y regresa al login
  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>

      {!hideNavbar && (
        <nav className="d23-navbar">

          <Link
            to="/"
            className="d23-brand"
            onClick={goToTop}
          >

            <img src={logo} alt="Distrito 23" />

            <div className="d23-brand-text">
              <strong>DISTRITO <span>23</span></strong>
              <small>URBAN STREETWEAR</small>
            </div>

          </Link>

          <div className="d23-nav-links">

            <Link
              to="/catalogo"
              onClick={goToTop}
            >
              Catálogo
            </Link>

            <Link
              to="/coleccion"
              onClick={goToTop}
            >
              Colección
            </Link>

            <Link
              to="/admin"
              onClick={goToTop}
            >
              Panel administrativo
            </Link>

          </div>

          {isAuthenticated ? (
            <div className="d23-nav-actions">
              <Link
                to="/admin/productos/nuevo"
                className="d23-nav-button"
                onClick={goToTop}
              >
                + Agregar prenda
              </Link>

              <button
                type="button"
                className="d23-nav-logout"
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="d23-nav-button"
              onClick={goToTop}
            >
              Iniciar sesión
            </Link>
          )}

        </nav>
      )}

      <Routes>

        {/* Rutas públicas */}
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/coleccion" element={<Coleccion />} />
        <Route path="/coleccion/:collectionId" element={<DetalleColeccion />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/login" element={<Login />} />

        {/* Rutas del administrador: piden sesión iniciada */}
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <PanelAdmin />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/productos/nuevo"
          element={
            <PrivateRoute>
              <ProductNew />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/productos/:id/editar"
          element={
            <PrivateRoute>
              <ProductEdit />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </>
  );
}

export default App;
