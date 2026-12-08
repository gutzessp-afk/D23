import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';

import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Coleccion from './pages/Coleccion';
import DetalleColeccion from './pages/DetalleColeccion';
import DetalleProducto from './pages/DetalleProducto';
import Login from './pages/Login';
import PanelAdmin from './pages/PanelAdmin';
import ProductNew from './pages/Admin/ProductNew';

import logo from './assets/logo-d23.jpeg';

import './Navigation.css';
import './pages/Coleccion.css';

function App() {

  const location = useLocation();

  function goToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>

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

        <Link
          to="/admin/productos/nuevo"
          className="d23-nav-button"
          onClick={goToTop}
        >
          + Agregar prenda
        </Link>

      </nav>

      <Routes>

        <Route
          path="/"
          element={<Inicio />}
        />

        <Route
          path="/catalogo"
          element={<Catalogo />}
        />

        <Route
          path="/coleccion"
          element={<Coleccion />}
        />

        <Route
          path="/coleccion/:collectionId"
          element={<DetalleColeccion />}
        />

        <Route
          path="/producto/:id"
          element={<DetalleProducto />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/admin"
          element={<PanelAdmin />}
        />

        <Route
          path="/admin/productos/nuevo"
          element={<ProductNew />}
        />

      </Routes>

    </>
  );
}

export default App;