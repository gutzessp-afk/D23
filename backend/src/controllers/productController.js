
import mongoose from 'mongoose';
import Product from '../models/Product.js';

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

        const allowedFields = [
            'name',
            'description',
            'category',
            'price',
            'sizes',
            'stock',
            'imageUrl'
        ];

        for (const field of allowedFields) {
            if (Object.hasOwn(req.body ?? {}, field)) {
                product[field] = req.body[field];
            }
        }

        await product.save();

        const updatedProduct = product.toObject();

        delete updatedProduct.createdBy;
        delete updatedProduct.__v;

        return res.status(200).json(updatedProduct);

    } catch (error) {
        if (error.name === 'ValidationError') {
            const field = Object.keys(error.errors)[0];

            return res.status(400).json({
                message: error.errors[field].message,
                field
            });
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
