import { Routes, Route, Link } from 'react-router-dom';

import Catalogo from './pages/Catalogo';
import DetalleProducto from './pages/DetalleProducto';
import Login from './pages/Login';
import PanelAdmin from './pages/PanelAdmin';

function App() {
  return (
    <>
      <nav>
        <Link to="/">Catálogo</Link> |{' '}
        <Link to="/productos/1">Detalle del producto</Link> |{' '}
        <Link to="/login">Iniciar sesión</Link> |{' '}
        <Link to="/admin">Panel administrativo</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Catalogo />} />
        <Route path="/productos/:id" element={<DetalleProducto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<PanelAdmin />} />
      </Routes>
    </>
  );
}

export default App;