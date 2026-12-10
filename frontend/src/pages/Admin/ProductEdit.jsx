import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../../components/ProductForm';
import api from '../../services/api';
import './ProductNew.css';

// SCRUM-41: editar una prenda reutilizando el formulario de SCRUM-38
function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await api(`/products/${id}`);
        setProduct(data);
      } catch (requestError) {
        setError(
          requestError.status === 404
            ? 'Producto no encontrado'
            : 'No se pudo cargar la prenda.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  async function handleSave(changes) {
    await api(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(changes)
    });

    navigate('/admin');
  }

  return (
    <main className="product-new">

      <section className="product-new-header">
        <span>DISTRITO 23 | ADMINISTRACIÓN</span>

        <h1>Editar prenda</h1>

        <p>
          Cambia los datos y guarda. Los cambios se ven
          en el catálogo al momento.
        </p>
      </section>

      <section className="product-new-container">

        <Link to="/admin" className="back-catalog">
          ← Volver al panel
        </Link>

        {loading && <p>Cargando prenda...</p>}

        {error && <p className="field-error" role="alert">{error}</p>}

        {product && (
          <ProductForm
            initialProduct={product}
            onSave={handleSave}
            submitLabel="Guardar cambios"
          />
        )}

      </section>

    </main>
  );
}

export default ProductEdit;
