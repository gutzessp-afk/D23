
import { Router } from 'express';

import {
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} from '../controllers/productController.js';

const router = Router();

// Consultar todos los productos
router.get('/', getProducts);

// Consultar un producto por ID
router.get('/:id', getProductById);

// Protección temporal hasta integrar la autenticación
const pendingAuth = (req, res) => {
    return res.status(503).json({
        message: 'Servicio temporalmente no disponible'
    });
};

// SCRUM-40: Actualizar un producto
router.put('/:id', pendingAuth, updateProduct);

// SCRUM-40: Eliminar un producto
router.delete('/:id', pendingAuth, deleteProduct);

export default router;
