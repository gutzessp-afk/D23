
import { useState, useRef } from 'react';

const categories = [
  'Playeras',
  'Sudaderas',
  'Pantalones',
  'Gorras',
  'Accesorios'
];

const availableSizes = [
  'XS', 'S', 'M', 'L', 'XL', 'XXL', 'Única'
];

const collections = [
  { value: 'catalog', label: 'Catálogo habitual' },
  { value: 'originals', label: 'D23 Originals' },
  { value: 'street', label: 'Street Edition' },
  { value: 'limited', label: 'Limited Drop' }
];

// Convierte un producto del API en valores del formulario (todo como texto)
function toFormValues(product) {
  return {
    name: product?.name ?? '',
    description: product?.description ?? '',
    category: product?.category ?? '',
    collectionId: product?.collectionId ?? 'catalog',
    price: product?.price !== undefined ? String(product.price) : '',
    sizes: Array.isArray(product?.sizes) ? product.sizes : [],
    stock: product?.stock !== undefined ? String(product.stock) : '',
    imageUrl: product?.imageUrl ?? ''
  };
}

// La imagen puede ser una URL http(s) o una ruta de /public (ej. /products/catalog/x.png)
function isValidImage(value) {
  if (value.startsWith('/') && !value.startsWith('//')) return true;

  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol);
  } catch {
    return false;
  }
}

// SCRUM-38 (agregar) y SCRUM-41 (editar): el mismo formulario sirve para ambos
function ProductForm({ onSave, initialProduct = null, submitLabel = 'Guardar prenda' }) {
  const [form, setForm] = useState(() => toFormValues(initialProduct));

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const submitting = useRef(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));

    setErrors(previous => ({
      ...previous,
      [name]: '',
      general: ''
    }));
  }

  function handleSize(size) {
    setForm(previous => ({
      ...previous,
      sizes: previous.sizes.includes(size)
        ? previous.sizes.filter(item => item !== size)
        : [...previous.sizes, size]
    }));

    setErrors(previous => ({
      ...previous,
      sizes: ''
    }));
  }

  function validate() {
    const newErrors = {};

    if (form.name.trim().length < 2 ||
        form.name.trim().length > 80) {
      newErrors.name = 'El nombre debe tener entre 2 y 80 caracteres.';
    }

    if (!categories.includes(form.category)) {
      newErrors.category = 'Selecciona una categoría válida.';
    }

    // RF-13: mismo texto que la spec y que el servidor
    const price = form.price.trim();

    if (!/^-?\d+(\.\d+)?$/.test(price) || Number(price) <= 0) {
      newErrors.price = 'El precio debe ser mayor que 0';
    } else if (!/^\d+(\.\d{1,2})?$/.test(price)) {
      newErrors.price = 'El precio puede tener máximo 2 decimales';
    }

    if (form.sizes.length === 0) {
      newErrors.sizes = 'Selecciona al menos una talla.';
    }

    if (
      form.stock.trim() === '' ||
      !Number.isInteger(Number(form.stock)) ||
      Number(form.stock) < 0
    ) {
      newErrors.stock = 'Ingresa una cantidad entera igual o mayor a cero.';
    }

    if (!collections.some(item => item.value === form.collectionId)) {
      newErrors.collectionId = 'Selecciona una colección válida.';
    }

    if (form.imageUrl.trim() && !isValidImage(form.imageUrl.trim())) {
      newErrors.imageUrl = 'Ingresa una URL válida (https://...) o una ruta como /products/...';
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting.current) return;

    const newErrors = validate();

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    submitting.current = true;
    setSaving(true);

    try {
      await onSave({
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        imageUrl: form.imageUrl.trim()
      });
    } catch (error) {
      if (error.field &&
          Object.hasOwn(form, error.field)) {
        setErrors({
          [error.field]: error.message
        });
      } else {
        setErrors({
          general: error.message || 'No se pudo guardar la prenda.'
        });
      }
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  return (
    <form
      className="product-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <fieldset disabled={saving}>

        <div className="form-field">
          <label htmlFor="name">Nombre de la prenda *</label>

          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ej. Sudadera D23"
          />

          {errors.name && (
            <small className="field-error">{errors.name}</small>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="description">Descripción</label>

          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe la prenda"
            rows={4}
          />
        </div>

        <div className="form-field">
          <label htmlFor="category">Categoría *</label>

          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="">Selecciona una categoría</option>

            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {errors.category && (
            <small className="field-error">{errors.category}</small>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="collectionId">Colección *</label>

          <select
            id="collectionId"
            name="collectionId"
            value={form.collectionId}
            onChange={handleChange}
          >
            {collections.map(item => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          {errors.collectionId && (
            <small className="field-error">{errors.collectionId}</small>
          )}
        </div>

        <div className="form-grid">

          <div className="form-field">
            <label htmlFor="price">Precio (MXN) *</label>

            <input
              id="price"
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              placeholder="0.00"
            />

            {errors.price && (
              <small className="field-error">{errors.price}</small>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="stock">Existencias *</label>

            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={handleChange}
              placeholder="0"
            />

            {errors.stock && (
              <small className="field-error">{errors.stock}</small>
            )}
          </div>

        </div>

        <div className="form-field">
          <span>Tallas disponibles *</span>

          <div className="size-options">
            {availableSizes.map(size => (
              <label key={size} className="size-option">
                <input
                  type="checkbox"
                  checked={form.sizes.includes(size)}
                  onChange={() => handleSize(size)}
                />

                <span>{size}</span>
              </label>
            ))}
          </div>

          {errors.sizes && (
            <small className="field-error">{errors.sizes}</small>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="imageUrl">URL de la imagen</label>

          <input
            id="imageUrl"
            name="imageUrl"
            type="text"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="https://... o /products/catalog/foto.png"
          />

          {errors.imageUrl && (
            <small className="field-error">{errors.imageUrl}</small>
          )}
        </div>

        {errors.general && (
          <p className="field-error" role="alert">
            {errors.general}
          </p>
        )}

        <button
          className="save-product"
          type="submit"
          disabled={saving}
        >
          {saving ? 'Guardando prenda...' : submitLabel}
        </button>

      </fieldset>
    </form>
  );
}

export default ProductForm;
