
import { Router } from 'express';

import {
    getProducts,
    getProductById
} from '../controllers/productController.js';

const router = Router();

// Consultar todos los productos
router.get('/', getProducts);

// Consultar un producto por ID
router.get('/:id', getProductById);

export default router;
