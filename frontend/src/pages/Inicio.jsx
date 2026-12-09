import { Link } from 'react-router-dom';
import logo from '../assets/logo-d23.jpeg';
import './Catalogo.css';

function Inicio() {
  return (
    <main className="catalog-page">

      <section className="catalog-header">

        <div className="catalog-hero-content">

          <span className="catalog-brand">
            DISTRITO 23 / URBAN STREETWEAR
          </span>

          <h1>
            TU ESTILO.
            <span>TUS REGLAS.</span>
          </h1>

          <p>
            No sigas tendencias, crea las tuyas.
            Descubre nuestra colección de ropa urbana
            y expresa tu propia identidad.
          </p>

          <Link
            to="/catalogo"
            className="catalog-explore"
          >
            EXPLORAR CATÁLOGO →
          </Link>

          <div className="catalog-hero-label">
            ESTILO URBANO / IDENTIDAD PROPIA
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

      <section className="catalog-content">

        <div className="catalog-title">
          <div>
            <span className="catalog-subtitle">
              ENCUENTRA TU IDENTIDAD
            </span>

            <h2>EXPLORA DISTRITO 23</h2>

            <p>
              Descubre nuestras prendas y colecciones.
            </p>
          </div>
        </div>

        <div className="home-sections">

          <article className="home-section-card">

            <span>01 / STREETWEAR</span>

            <h2>CATÁLOGO</h2>

            <p>
              Descubre nuestras playeras, sudaderas,
              pantalones, gorras y accesorios.
            </p>

            <Link
              to="/catalogo"
              className="product-link"
            >
              VER CATÁLOGO →
            </Link>

          </article>

          <article className="home-section-card">

            <span>02 / EXCLUSIVE DROPS</span>

            <h2>COLECCIÓN</h2>

            <p>
              Explora nuestras ediciones especiales,
              prendas exclusivas y de temporada.
            </p>

            <Link
              to="/coleccion"
              className="product-link"
            >
              VER COLECCIÓN →
            </Link>

          </article>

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

export default Inicio;