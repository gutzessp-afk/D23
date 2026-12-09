import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import api from '../services/api';
import logo from '../assets/logo-d23.jpeg';
import './Catalogo.css';
import './Coleccion.css';

const collections = {
  originals: {
    name: 'D23 ORIGINALS',
    title: 'D23',
    subtitle: 'ORIGINALS.',
    label: 'IDENTIDAD PROPIA',
    description: 'Diseños originales, grafitis, coronas y estampados que representan nuestra identidad.'
  },
  street: {
    name: 'STREET EDITION',
    title: 'STREET',
    subtitle: 'EDITION.',
    label: 'CULTURA URBANA',
    description: 'Dragones, llamas, calaveras y diseños inspirados en la cultura de las calles.'
  },
  limited: {
    name: 'LIMITED DROP',
    title: 'LIMITED',
    subtitle: 'DROP.',
    label: 'EDICIÓN LIMITADA',
    description: 'Prendas especiales con diseños elaborados y acabados de estilo premium.'
  }
};

function DetalleColeccion() {

  const { collectionId } = useParams();

  const collection = collections[collectionId];

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    const controller = new AbortController();

    async function loadProducts() {

      setLoading(true);
      setError('');

      try {

        const data = await api('/products', {
          signal: controller.signal
        });

        setProducts(
          data.filter(
            product => product.collectionId === collectionId
          )
        );

      } catch {

        if (!controller.signal.aborted) {
          setError('No se pudieron cargar las prendas.');
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    }

    loadProducts();

    return () => controller.abort();

  }, [collectionId]);

  function exploreProducts() {

    document.getElementById('collection-products')
      ?.scrollIntoView({
        behavior: 'smooth'
      });

  }

  if (!collection) {

    return (
      <main className="catalog-page">

        <section className="catalog-content">

          <h2>Colección no encontrada</h2>

          <Link
            to="/coleccion"
            className="product-link"
          >
            ← VOLVER A COLECCIONES
          </Link>

        </section>

      </main>
    );

  }

  return (

    <main
      className={`catalog-page collection-page collection-${collectionId}`}
    >

      <section className="catalog-header">

        <div className="catalog-hero-content">

          <Link
            to="/coleccion"
            className="collection-back"
          >
            ← VOLVER A COLECCIONES
          </Link>

          <span className="catalog-brand">
            DISTRITO 23 / {collection.label}
          </span>

          <h1>

            {collection.title}

            <span>{collection.subtitle}</span>

          </h1>

          <p>{collection.description}</p>

          <button
            type="button"
            className="catalog-explore"
            onClick={exploreProducts}
          >
            EXPLORAR PRENDAS →
          </button>

          <div className="catalog-hero-label">
            EXCLUSIVE STREETWEAR / DISTRITO 23
          </div>

        </div>

        <div className="catalog-hero-visual">

          <img
            src={logo}
            alt={collection.name}
          />

        </div>

      </section>

      <div className="catalog-strip">

        <span>{collection.name}</span>
        <span>✦</span>
        <span>DISTRITO 23</span>
        <span>✦</span>
        <span>{collection.label}</span>

      </div>

      <section
        className="catalog-content"
        id="collection-products"
      >

        <div className="catalog-title">

          <div>

            <span className="catalog-subtitle">
              D23 / EXCLUSIVE DROPS
            </span>

            <h2>{collection.name}</h2>

            <p>{collection.description}</p>

          </div>

          {!loading && !error && (

            <span className="catalog-count">
              {products.length} productos
            </span>

          )}

        </div>

        {loading && (

          <p className="catalog-message" role="status">
            Cargando prendas...
          </p>

        )}

        {error && (

          <p className="catalog-message" role="alert">
            {error}
          </p>

        )}

        {!loading && !error && products.length === 0 && (

          <p className="catalog-message">
            Aún no hay prendas en esta colección.
          </p>

        )}

        {!loading && !error && products.length > 0 && (

          <div className="product-grid">

            {products.map(product => (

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

          <h2>DESCUBRE MÁS ESTILOS.</h2>

          <p>
            Explora nuestras otras colecciones
            y encuentra las prendas que representan
            tu identidad.
          </p>

          <Link
            to="/coleccion"
            className="product-link"
          >
            VER TODAS LAS COLECCIONES →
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
          className="catalog-back-top"
          onClick={() => window.scrollTo({
            top: 0,
            behavior: 'smooth'
          })}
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

export default DetalleColeccion;