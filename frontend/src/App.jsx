
import { Routes, Route, Link } from 'react-router-dom';

import Catalogo from './pages/Catalogo';
import DetalleProducto from './pages/DetalleProducto';
import Login from './pages/Login';
import PanelAdmin from './pages/PanelAdmin';
import ProductNew from './pages/Admin/ProductNew';

function App() {
  return (
    <>
      <nav>
        <Link to="/">Catálogo</Link> |{' '}
        <Link to="/login">Iniciar sesión</Link> |{' '}
        <Link to="/admin">Panel administrativo</Link> |{' '}
        <Link to="/admin/productos/nuevo">Agregar prenda</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Catalogo />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<PanelAdmin />} />
        <Route path="/admin/productos/nuevo" element={<ProductNew />} />
      </Routes>
    </>
  );
}

export default App;
