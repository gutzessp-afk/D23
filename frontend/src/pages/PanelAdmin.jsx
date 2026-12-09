import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import logo from '../assets/logo-d23.jpeg';
import './PanelAdmin.css';

function PanelAdmin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState('');
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await api('/products');
        setProducts(data);
      } catch {
        setError('No se pudo cargar el inventario.');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // SCRUM-41: borrar con confirmación (RF-11)
  async function handleDelete(product) {
    const confirmed = window.confirm(
      `¿Seguro que quieres eliminar "${product.name}"? Esta acción no se puede deshacer.`
    );

    if (!confirmed) return;

    setActionError('');
    setDeletingId(product._id);

    try {
      await api(`/products/${product._id}`, { method: 'DELETE' });
      setProducts(previous =>
        previous.filter(item => item._id !== product._id)
      );
    } catch (requestError) {
      setActionError(
        requestError.message || 'No se pudo eliminar la prenda.'
      );
    } finally {
      setDeletingId('');
    }
  }

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  );

  const totalCategories = new Set(
    products.map((product) => product.category)
  ).size;

  const formatPrice = (price) =>
    Number(price).toLocaleString('es-MX', {
      style: 'currency',
      currency: 'MXN'
    });

  return (
    <main className="d23-admin">

      <section className="admin-hero">
        <div>
          <span className="admin-label">
            DISTRITO 23 / ADMINISTRACIÓN
          </span>

          <h1>
            PANEL <span>ADMINISTRATIVO.</span>
          </h1>

          <p>
            Controla tu colección. Domina tu inventario.
          </p>

          <Link
            to="/admin/productos/nuevo"
            className="admin-add"
          >
            + AGREGAR PRENDA
          </Link>
        </div>

        <img src={logo} alt="Distrito 23" />
      </section>

      <section className="admin-content">

        <div className="admin-stats">

          <article className="admin-stat">
            <span>01 / PRODUCTOS</span>
            <strong>
              {loading || error ? '—' : products.length}
            </strong>
            <p>Productos registrados</p>
          </article>

          <article className="admin-stat">
            <span>02 / INVENTARIO</span>
            <strong>
              {loading || error ? '—' : totalStock}
            </strong>
            <p>Prendas en existencia</p>
          </article>

          <article className="admin-stat">
            <span>03 / CATEGORÍAS</span>
            <strong>
              {loading || error ? '—' : totalCategories}
            </strong>
            <p>Categorías disponibles</p>
          </article>

        </div>

        <div className="admin-inventory-title">
          <div>
            <span className="admin-label">
              D23 / STOCK
            </span>

            <h2>INVENTARIO DE PRENDAS</h2>
          </div>

          <Link
            to="/catalogo"
            className="admin-outline"
          >
            VER CATÁLOGO
          </Link>
        </div>

        {loading && (
          <p className="admin-message">
            Cargando inventario...
          </p>
        )}

        {error && (
          <p className="admin-message" role="alert">
            {error}
          </p>
        )}

        {actionError && (
          <p className="admin-message" role="alert">
            {actionError}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="admin-message">
            Aún no hay productos registrados.
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="admin-table-container">
            <table className="admin-table">

              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>

                    <td>
                      <div className="admin-product">

                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                          />
                        ) : (
                          <div className="admin-no-image">
                            D23
                          </div>
                        )}

                        <strong>{product.name}</strong>

                      </div>
                    </td>

                    <td>{product.category}</td>

                    <td>{formatPrice(product.price)}</td>

                    <td>{product.stock}</td>

                    <td>
                      <span
                        className={
                          product.stock > 0
                            ? 'admin-available'
                            : 'admin-soldout'
                        }
                      >
                        {product.stock > 0
                          ? 'Disponible'
                          : 'Agotado'}
                      </span>
                    </td>

                    <td>
                      <div className="admin-actions">
                        <Link
                          to={`/producto/${product._id}`}
                          className="admin-outline"
                        >
                          Ver
                        </Link>

                        <Link
                          to={`/admin/productos/${product._id}/editar`}
                          className="admin-outline"
                        >
                          Editar
                        </Link>

                        <button
                          type="button"
                          className="admin-delete"
                          onClick={() => handleDelete(product)}
                          disabled={deletingId === product._id}
                        >
                          {deletingId === product._id
                            ? 'Eliminando...'
                            : 'Eliminar'}
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </section>

      <footer className="admin-footer">
        DISTRITO 23 — TU ESTILO. TUS REGLAS.
      </footer>

    </main>
  );
}

export default PanelAdmin;