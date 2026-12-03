import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import api from '../services/api';
import './Catalogo.css';

function Catalogo() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await api('/products');
        setProducts(data);
      } catch {
        setError('No se pudieron cargar los productos.');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="catalog-page">
      <section className="catalog-header">
        <span className="catalog-brand">DISTRITO 23</span>

        <h1>CATÁLOGO</h1>

        <p>Descubre nuestra colección de ropa urbana.</p>
      </section>

      <section className="catalog-content">
        <div className="catalog-title">
          <h2>Nuestra colección</h2>

          {!loading && !error && (
            <span>{products.length} productos</span>
          )}
        </div>

        {loading && (
          <p className="catalog-message">
            Cargando productos...
          </p>
        )}

        {error && (
          <p className="catalog-message" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="catalog-message">
            Aún no hay productos
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Catalogo;