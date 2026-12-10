import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo-d23.jpeg';
import './ProductCard.css';

const collectionNames = {
  originals: 'D23 ORIGINALS',
  street: 'STREET EDITION',
  limited: 'LIMITED DROP'
};

function ProductCard({ product }) {

  const [imageError, setImageError] = useState(false);

  const formattedPrice = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(product.price);

  const available = product.stock > 0;

  const collectionName =
    collectionNames[product.collectionId];

  return (
    <article className="product-card d23-product-card">

      <div className="product-image">

        <span className="d23-product-badge">
          {collectionName || 'STREETWEAR'}
        </span>

        <Link
          to={`/producto/${product._id}`}
          className="d23-image-link"
          aria-label={`Ver detalles de ${product.name}`}
        >

          {product.imageUrl && !imageError ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="d23-image-placeholder">
              <img src={logo} alt="Distrito 23" />
              <p>Imagen no disponible</p>
            </div>
          )}

        </Link>

        <span
          className={
            available
              ? 'd23-stock-badge available'
              : 'd23-stock-badge soldout'
          }
        >
          {available ? 'DISPONIBLE' : 'AGOTADO'}
        </span>

      </div>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <p className="product-price">
          {formattedPrice}
          <small> MXN</small>
        </p>

        <div className="d23-card-size-label">
          TALLAS DISPONIBLES
        </div>

        <div className="d23-card-sizes">

          {(product.sizes || []).map((size) => (
            <span key={size}>
              {size}
            </span>
          ))}

          {!product.sizes?.length && (
            <small>Sin tallas registradas</small>
          )}

        </div>

        <div className="d23-card-stock">

          <span
            className={
              available
                ? 'd23-stock-available'
                : 'd23-stock-soldout'
            }
          >
            ● {available ? 'En existencia' : 'Agotado'}
          </span>

          <small>
            {product.stock} unidades
          </small>

        </div>

        <Link
          to={`/producto/${product._id}`}
          className="product-link"
        >
          VER DETALLES →
        </Link>

      </div>

    </article>
  );
}

export default ProductCard;