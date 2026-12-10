
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true,
        minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
        maxlength: [80, 'El nombre no puede superar 80 caracteres']
    },

    description: {
        type: String,
        trim: true,
        default: ''
    },

    category: {
        type: String,
        required: [true, 'La categoría es obligatoria'],
        enum: {
            values: [
                'Playeras',
                'Sudaderas',
                'Pantalones',
                'Gorras',
                'Accesorios'
            ],
            message: 'La categoría no es válida'
        }
    },

    // Sección de la tienda donde aparece la prenda (pantallas de Colección)
    collectionId: {
        type: String,
        default: 'catalog',
        enum: {
            values: ['catalog', 'originals', 'street', 'limited'],
            message: 'La colección no es válida'
        }
    },

    price: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        // RF-13: texto exacto de la spec; "abc" también es un precio inválido (§10)
        cast: 'El precio debe ser mayor que 0',
        validate: [
            {
                validator: (value) => Number.isFinite(value) && value > 0,
                message: 'El precio debe ser mayor que 0'
            },
            {
                validator: (value) => Number(value.toFixed(2)) === value,
                message: 'El precio puede tener máximo 2 decimales'
            }
        ]
    },

    sizes: {
        type: [{
            type: String,
            cast: 'La talla no es válida',
            enum: {
                values: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Única'],
                message: 'La talla no es válida'
            }
        }],
        required: [true, 'Las tallas son obligatorias'],
        validate: {
            validator: (value) => value.length > 0,
            message: 'Debes seleccionar al menos una talla'
        }
    },

    stock: {
        type: Number,
        required: [true, 'El stock es obligatorio'],
        cast: 'El stock debe ser un número entero',
        min: [0, 'El stock no puede ser negativo'],
        validate: {
            validator: Number.isInteger,
            message: 'El stock debe ser un número entero'
        }
    },

    imageUrl: {
        type: String,
        trim: true,
        default: '',
        validate: {
            // URL http(s) o ruta de la carpeta public del frontend (/products/...)
            validator: (value) => {
                if (!value) return true;

                if (value.startsWith('/') && !value.startsWith('//')) {
                    return true;
                }

                try {
                    const url = new URL(value);
                    return ['http:', 'https:'].includes(url.protocol);
                } catch {
                    return false;
                }
            },
            message: 'La URL de la imagen no es válida'
        }
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'El usuario creador es obligatorio']
    }

}, {
    timestamps: true
});

export default mongoose.model('Product', productSchema);
