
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
