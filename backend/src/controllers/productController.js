
import mongoose from 'mongoose';
import Product from '../models/Product.js';

// Campos que el administrador puede mandar al crear o editar
const allowedFields = [
    'name',
    'description',
    'category',
    'collectionId',
    'price',
    'sizes',
    'stock',
    'imageUrl'
];

function pickAllowed(body) {
    const data = {};

    for (const field of allowedFields) {
        if (Object.hasOwn(body ?? {}, field)) {
            data[field] = body[field];
        }
    }

    return data;
}

// Respuesta sin datos internos
function toPublic(product) {
    const result = product.toObject();

    delete result.createdBy;
    delete result.__v;

    return result;
}

// Respuesta 400 con el primer campo inválido (RF-13)
function validationError(res, error) {
    const field = Object.keys(error.errors)[0];

    return res.status(400).json({
        message: error.errors[field].message,
        field
    });
}

// Obtener todos los productos
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find()
            .select('-createdBy -__v')
            .sort({ createdAt: -1 });

        return res.status(200).json(products);

    } catch (error) {
        return res.status(500).json({
            message: 'Error al consultar los productos'
        });
    }
};

// Obtener un producto por ID
export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        const product = await Product.findById(id)
            .select('-createdBy -__v');

        if (!product) {
            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        return res.status(200).json(product);

    } catch (error) {
        return res.status(500).json({
            message: 'Error al consultar el producto'
        });
    }
};

// SCRUM-37: Crear un producto (solo admin)
export const createProduct = async (req, res) => {
    try {
        const product = await Product.create({
            ...pickAllowed(req.body),
            createdBy: req.user.id
        });

        return res.status(201).json(toPublic(product));

    } catch (error) {
        if (error.name === 'ValidationError') {
            return validationError(res, error);
        }

        return res.status(500).json({
            message: 'Error al crear el producto'
        });
    }
};

// SCRUM-40: Actualizar un producto
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        Object.assign(product, pickAllowed(req.body));

        await product.save();

        return res.status(200).json(toPublic(product));

    } catch (error) {
        if (error.name === 'ValidationError') {
            return validationError(res, error);
        }

        return res.status(500).json({
            message: 'Error al actualizar el producto'
        });
    }
};

// SCRUM-40: Eliminar un producto
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        return res.status(200).json({
            message: 'Producto eliminado correctamente'
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Error al eliminar el producto'
        });
    }
};
