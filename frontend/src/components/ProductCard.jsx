import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  const formattedPrice = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(product.price);

  return (
    <article className="product-card">
      <div className="product-image">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
          />
        ) : (
          <span>Imagen no disponible</span>
        )}
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <p className="product-price">
          {formattedPrice}
        </p>

        <Link
          to={`/producto/${product._id}`}
          className="product-link"
        >
          Ver detalles
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;