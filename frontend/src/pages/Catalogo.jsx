import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import api from '../services/api';
import logo from '../assets/logo-d23.jpeg';
import './Catalogo.css';

function Catalogo() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await api('/products');

        const catalogProducts = data.filter(
          (product) =>
            !product.collectionId ||
            product.collectionId === 'catalog'
        );

        setProducts(catalogProducts);

      } catch {
        setError('No se pudieron cargar los productos.');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  function exploreProducts() {
    document.getElementById('prendas')?.scrollIntoView({
      behavior: 'smooth'
    });
  }

  return (
    <main className="catalog-page">

      <section className="catalog-header">

        <div className="catalog-hero-content">

          <span className="catalog-brand">
            DISTRITO 23 / STREETWEAR
          </span>

          <h1>
            CATÁLOGO
            <span>URBANO.</span>
          </h1>

          <p>
            Encuentra las prendas esenciales para tu día a día.
            Diseños urbanos que representan tu identidad.
          </p>

          <button
            type="button"
            className="catalog-explore"
            onClick={exploreProducts}
          >
            EXPLORAR PRENDAS →
          </button>

          <div className="catalog-hero-label">
            STREETWEAR / ESTILO SIN LÍMITES
          </div>

        </div>

        <div className="catalog-hero-visual">
          <img
            src={logo}
            alt="Logotipo original Distrito 23"
          />
        </div>

      </section>

      <div className="catalog-strip">
        <span>STREETWEAR</span>
        <span>✦</span>
        <span>DISTRITO 23</span>
        <span>✦</span>
        <span>ESTILO SIN LÍMITES</span>
      </div>

      <section
        className="catalog-content"
        id="prendas"
      >

        <div className="catalog-title">

          <div>
            <span className="catalog-subtitle">
              D23 / PRENDAS ESENCIALES
            </span>

            <h2>CATÁLOGO DE PRENDAS</h2>

            <p>
              Encuentra las prendas que definen tu estilo.
            </p>
          </div>

          {!loading && !error && (
            <span className="catalog-count">
              {products.length} productos
            </span>
          )}

        </div>

        {loading && (
          <p className="catalog-message" role="status">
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

      <section className="catalog-content">

        <div className="home-section-card">

          <span>D23 / EXCLUSIVE DROPS</span>

          <h2>¿BUSCAS ALGO EXCLUSIVO?</h2>

          <p>
            Descubre nuestros diseños originales,
            ediciones especiales y prendas de temporada.
            Lleva tu estilo al siguiente nivel.
          </p>

          <Link
            to="/coleccion"
            className="product-link"
          >
            EXPLORAR COLECCIONES →
          </Link>

        </div>

      </section>

      <footer className="catalog-footer">

        <div className="catalog-footer-brand">

          <img src={logo} alt="Distrito 23" />

          <div>
            <h3>DISTRITO <span>23</span></h3>
            <p>Urban Streetwear</p>
          </div>

        </div>

        <p>Tu estilo. Tus reglas. Tu distrito.</p>

        <button
          type="button"
          onClick={() => window.scrollTo({
            top: 0,
            behavior: 'smooth'
          })}
          className="catalog-back-top"
        >
          VOLVER ARRIBA ↑
        </button>

        <div className="catalog-copyright">
          © {new Date().getFullYear()} Distrito 23.
          Todos los derechos reservados.
        </div>

      </footer>

    </main>
  );
}

export default Catalogo;