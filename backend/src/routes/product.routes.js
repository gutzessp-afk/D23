
import { Router } from 'express';

import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from '../controllers/productController.js';

// Bloqueo de seguridad si alguien monta el router sin pasarle los middlewares.
// app.js lo monta con verifyToken y requireAdmin.
const pendingAuth = (req, res) => {
    return res.status(503).json({
        message: 'Servicio temporalmente no disponible'
    });
};

// Configurar las rutas de productos
export const createProductRouter = (
    verifyToken = pendingAuth,
    requireAdmin = pendingAuth
) => {
    const router = Router();

    // Consultar todos los productos
    router.get('/', getProducts);

    // Consultar un producto por ID
    router.get('/:id', getProductById);

    // SCRUM-37: Crear producto
    router.post('/',
        verifyToken,
        requireAdmin,
        createProduct
    );

    // SCRUM-40: Actualizar producto
    router.put('/:id',
        verifyToken,
        requireAdmin,
        updateProduct
    );

    // SCRUM-40: Eliminar producto
    router.delete('/:id',
        verifyToken,
        requireAdmin,
        deleteProduct
    );

    return router;
};
