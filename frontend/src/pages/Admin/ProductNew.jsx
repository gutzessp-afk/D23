import { Link, useNavigate } from 'react-router-dom';
import ProductForm from '../../components/ProductForm';
import api from '../../services/api';
import './ProductNew.css';

function ProductNew() {
  const navigate = useNavigate();

  async function handleSave(product) {
    await api('/products', {
      method: 'POST',
      body: JSON.stringify(product)
    });

    navigate('/catalogo');
  }

  return (
    <main className="product-new">

      <section className="product-new-header">
        <span>DISTRITO 23 | ADMINISTRACIÓN</span>

        <h1>Agregar nueva prenda</h1>

        <p>
          Completa la información para publicar
          una nueva prenda en el catálogo.
        </p>
      </section>

      <section className="product-new-container">

        <Link to="/catalogo" className="back-catalog">
          ← Volver al catálogo
        </Link>

        <ProductForm onSave={handleSave} />

      </section>

    </main>
  );
}

export default ProductNew;