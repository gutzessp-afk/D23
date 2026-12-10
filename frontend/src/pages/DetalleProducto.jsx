import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import logo from '../assets/logo-d23.jpeg';
import './DetalleProducto.css';
import './LimitedProduct.css';

const DROP_END = new Date(
  '2027-01-07T23:59:59-06:00'
).getTime();

function getTimeRemaining() {
  const difference = Math.max(0, DROP_END - Date.now());

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    expired: difference === 0
  };
}

function LimitedTimer() {
  const [time, setTime] = useState(getTimeRemaining);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const format = (value) =>
    String(value).padStart(2, '0');

  return (
    <div className="limited-sale-box">

      <h3>
        ◷ {time.expired
          ? 'DROP FINALIZADO'
          : 'VENTA POR TIEMPO LIMITADO'}
      </h3>

      {time.expired ? (

        <p className="limited-days">
          Esta edición ha finalizado.
        </p>

      ) : (

        <>
          <p className="limited-days">
            {time.days} {time.days === 1 ? 'día restante' : 'días restantes'}
          </p>

          <p className="limited-clock">
            {format(time.hours)} h : {' '}
            {format(time.minutes)} min : {' '}
            {format(time.seconds)} seg
          </p>
        </>

      )}

    </div>
  );
}

function DetalleProducto() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setLoading(true);
      setError('');
      setProduct(null);
      setImageError(false);

      try {
        const data = await api(`/products/${id}`, {
          signal: controller.signal
        });

        if (!controller.signal.aborted) {
          setProduct(data);
        }

      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error.status === 404
              ? 'Producto no encontrado'
              : 'No se pudo cargar el producto.'
          );
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => controller.abort();

  }, [id]);

  const formatPrice = (price) =>
    new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);

  const isLimited = product?.collectionId === 'limited';

  const collectionNames = {
    originals: 'D23 ORIGINALS',
    street: 'STREET EDITION',
    limited: 'LIMITED DROP'
  };

  const collectionName =
    collectionNames[product?.collectionId];

  const backRoute = collectionName
    ? `/coleccion/${product.collectionId}`
    : '/catalogo';

  return (
    <main className="detail-page">

      <div className="detail-banner">
        DISTRITO 23 / URBAN STREETWEAR
      </div>

      <section className="detail-container">

        <Link
          to={backRoute}
          className="detail-back"
        >
          ← VOLVER A {collectionName || 'CATÁLOGO'}
        </Link>

        {loading && (
          <p className="detail-message" role="status">
            Cargando producto...
          </p>
        )}

        {error && (
          <p className="detail-message" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && !product && (
          <p className="detail-message">
            Producto no encontrado
          </p>
        )}

        {!loading && !error && product && (

          <div className="detail-grid">

            <div className="detail-image">

              <span className="detail-image-label">
                {collectionName || 'D23 / STREETWEAR'}
              </span>

              {product.imageUrl && !imageError ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="detail-no-image">
                  <img src={logo} alt="Distrito 23" />
                  <p>Imagen no disponible</p>
                </div>
              )}

            </div>

            <div className="detail-info">

              <span className="detail-category">
                {/* RF-08: la categoría siempre se muestra */}
                {`${collectionName || 'D23'} / ${product.category}`}
              </span>

              <h1>{product.name}</h1>

              <p className="detail-price">
                {formatPrice(product.price)}
                <small> MXN</small>
              </p>

              {isLimited && <LimitedTimer />}

              <p className="detail-description">
                {product.description ||
                  'Prenda de nuestra línea de ropa urbana Distrito 23.'}
              </p>

              <div className="detail-divider" />

              <h3>TALLAS DISPONIBLES</h3>

              <div className="detail-sizes">

                {(product.sizes || []).map((size) => (
                  <span key={size}>
                    {size}
                  </span>
                ))}

                {!product.sizes?.length && (
                  <p>Sin tallas registradas.</p>
                )}

              </div>

              <div className="detail-divider" />

              {isLimited ? (

                <div className="limited-stock">

                  {product.stock > 0 ? (
                    <p>
                      ¡Solo {product.stock === 1
                        ? 'queda'
                        : 'quedan'} {product.stock}{' '}
                      {product.stock === 1
                        ? 'unidad'
                        : 'unidades'}!
                    </p>
                  ) : (
                    // RF-08: con stock 0 se muestra "Agotado"
                    <p>Agotado · edición terminada</p>
                  )}

                </div>

              ) : (

                <div className="detail-stock">

                  <span
                    className={
                      product.stock > 0
                        ? 'detail-available'
                        : 'detail-soldout'
                    }
                  >
                    ● {product.stock > 0
                      ? 'Disponible'
                      : 'Agotado'}
                  </span>

                  <p>
                    {product.stock} prendas en existencia
                  </p>

                </div>

              )}

              <Link
                to={backRoute}
                className="detail-button"
              >
                SEGUIR EXPLORANDO →
              </Link>

              <div className="detail-signature">
                TU ESTILO. TUS REGLAS. TU DISTRITO.
              </div>

            </div>

          </div>

        )}

      </section>

      <footer className="detail-footer">
        DISTRITO 23 — ESTILO SIN LÍMITES
      </footer>

    </main>
  );
}

export default DetalleProducto;