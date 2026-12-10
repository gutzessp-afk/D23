import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import logo from '../assets/logo-d23.jpeg';
import './Catalogo.css';
import './Coleccion.css';

const collections = [
  {
    id: 'originals',
    number: '01',
    name: 'D23 ORIGINALS',
    description: 'Diseños originales, grafitis y estampados que representan nuestra identidad.',
    label: 'IDENTIDAD PROPIA'
  },
  {
    id: 'street',
    number: '02',
    name: 'STREET EDITION',
    description: 'Dragones, llamas, calaveras y diseños inspirados en la cultura urbana.',
    label: 'CULTURA URBANA'
  },
  {
    id: 'limited',
    number: '03',
    name: 'LIMITED DROP',
    description: 'Ediciones especiales con diseños elaborados y acabados de estilo premium.',
    label: 'EDICIÓN LIMITADA'
  }
];

function Coleccion() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    const controller = new AbortController();

    async function loadProducts() {

      try {

        const data = await api('/products', {
          signal: controller.signal
        });

        setProducts(data);

      } catch {

        if (!controller.signal.aborted) {
          setError('No se pudieron cargar las colecciones.');
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    }

    loadProducts();

    return () => controller.abort();

  }, []);

  function exploreCollections() {

    document.getElementById('colecciones')
      ?.scrollIntoView({
        behavior: 'smooth'
      });

  }

  return (

    <main className="catalog-page collection-page">

      <section className="catalog-header">

        <div className="catalog-hero-content">

          <span className="catalog-brand">
            DISTRITO 23 / EXCLUSIVE DROPS
          </span>

          <h1>
            COLECCIÓN
            <span>EXCLUSIVA.</span>
          </h1>

          <p>
            No somos una tendencia. Somos una identidad.
            Descubre nuestras ediciones especiales,
            diseños originales y colecciones urbanas.
          </p>

          <button
            type="button"
            className="catalog-explore"
            onClick={exploreCollections}
          >
            EXPLORAR COLECCIONES →
          </button>

          <div className="catalog-hero-label">
            EXCLUSIVE STREETWEAR / DISTRITO 23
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

        <span>EXCLUSIVE DROPS</span>
        <span>✦</span>
        <span>DISTRITO 23</span>
        <span>✦</span>
        <span>LIMITED EDITION</span>

      </div>

      <section
        className="catalog-content"
        id="colecciones"
      >

        <div className="catalog-title">

          <div>

            <span className="catalog-subtitle">
              D23 / EDICIONES ESPECIALES
            </span>

            <h2>COLECCIONES EXCLUSIVAS</h2>

            <p>
              Tres conceptos. Una misma identidad.
              Elige la colección que representa tu estilo.
            </p>

          </div>

        </div>

        {loading && (

          <p className="catalog-message" role="status">
            Cargando colecciones...
          </p>

        )}

        {error && (

          <p className="catalog-message" role="alert">
            {error}
          </p>

        )}

        <div className="exclusive-grid">

          {collections.map((collection) => {

            const count = products.filter(
              product =>
                product.collectionId === collection.id
            ).length;

            return (

              <article
                key={collection.id}
                className={`exclusive-card ${collection.id}`}
              >

                <div className="exclusive-number">
                  {collection.number}
                </div>

                <div className="exclusive-info">

                  <span className="exclusive-label">
                    {collection.label}
                  </span>

                  <h2>{collection.name}</h2>

                  <p>{collection.description}</p>

                  {!loading && !error && (

                    <p className="collection-product-count">
                      {count} prendas exclusivas
                    </p>

                  )}

                  <Link
                    to={`/coleccion/${collection.id}`}
                    className="exclusive-status"
                  >
                    VER COLECCIÓN →
                  </Link>

                </div>

              </article>

            );

          })}

        </div>

      </section>

      <section className="catalog-content">

        <div className="home-section-card">

          <span>D23 / STREETWEAR</span>

          <h2>EL ESTILO NO TIENE LÍMITES.</h2>

          <p>
            Combina nuestras prendas exclusivas
            con los diseños urbanos del catálogo habitual.
            Crea tu propio estilo.
          </p>

          <Link
            to="/catalogo"
            className="product-link"
          >
            EXPLORAR CATÁLOGO →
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

export default Coleccion;