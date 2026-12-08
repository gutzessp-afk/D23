import express from 'express';
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const app = express();

const dataFile = new URL(
    './productos-respaldo.json',
    import.meta.url
);

app.use((req, res, next) => {

    res.setHeader(
        'Access-Control-Allow-Origin',
        'http://localhost:5173'
    );

    res.setHeader(
        'Access-Control-Allow-Headers',
        'Content-Type, Authorization'
    );

    res.setHeader(
        'Access-Control-Allow-Methods',
        'GET, POST, OPTIONS'
    );

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());

// Productos iniciales de prueba

const initialProducts = [
    {
        _id: '507f1f77bcf86cd799439012',
        name: 'Sudadera D23',
        description: 'Sudadera de estilo urbano, ideal para combinar con prendas streetwear.',
        category: 'Sudaderas',
        price: 599.99,
        sizes: ['M', 'L', 'XL'],
        stock: 10,
        imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1000'
    },
    {
        _id: '507f1f77bcf86cd799439011',
        name: 'Playera D23',
        description: 'Playera casual inspirada en la cultura urbana y el estilo libre.',
        category: 'Playeras',
        price: 299,
        sizes: ['M', 'L'],
        stock: 5,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000'
    },
    {
        _id: '507f1f77bcf86cd799439013',
        name: 'Gorra D23',
        description: 'Gorra urbana para complementar cualquier outfit streetwear.',
        category: 'Gorras',
        price: 249,
        sizes: ['Única'],
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=1000'
    },
    {
        _id: '507f1f77bcf86cd799439014',
        name: 'Pantalón urbano D23',
        description: 'Pantalón de estilo casual y urbano para crear combinaciones con personalidad.',
        category: 'Pantalones',
        price: 799,
        sizes: ['M', 'L'],
        stock: 6,
        imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1000'
    }
];

// Recuperar productos guardados

let products = initialProducts;

if (existsSync(dataFile)) {

    const savedProducts = JSON.parse(
        readFileSync(dataFile, 'utf8').replace(/^\uFEFF/, '')
    );

    if (!Array.isArray(savedProducts)) {
        throw new Error('El respaldo de productos no es válido.');
    }

    products = savedProducts.map((product) => {

        const original = initialProducts.find(
            (item) => item._id === product._id
        );

        return {
            ...product,
            description:
                product.description ||
                original?.description ||
                ''
        };
    });
}

// Guardar productos temporalmente

function saveProducts() {

    writeFileSync(
        dataFile,
        JSON.stringify(products, null, 2),
        'utf8'
    );
}

// GET: Consultar todos los productos

app.get('/api/products', (req, res) => {

    res.status(200).json(products);

});

// GET: Consultar un producto por ID

app.get('/api/products/:id', (req, res) => {

    const { id } = req.params;

    const product = products.find(
        (item) => item._id === id
    );

    if (!product) {

        return res.status(404).json({
            message: 'Producto no encontrado'
        });

    }

    res.status(200).json(product);

});

// POST: Registrar una nueva prenda

app.post('/api/products', (req, res) => {

    console.log('Datos recibidos:', req.body);

    if (req.body.name === 'Error servidor') {

        return res.status(400).json({
            message: 'El nombre de la prenda no es válido',
            field: 'name'
        });

    }

    setTimeout(() => {

        const product = {
            ...req.body,
            _id: randomBytes(12).toString('hex'),
            createdAt: new Date().toISOString()
        };

        products.unshift(product);

        try {
            saveProducts();
        } catch (error) {
            products.shift();

            console.error(error);

            return res.status(500).json({
                message: 'No se pudo guardar el producto'
            });
        }

        console.log('Prenda registrada:', product);
        console.log('Total de productos:', products.length);

        res.status(201).json(product);

    }, 3000);

});

// Iniciar servidor

app.listen(4000, '127.0.0.1', () => {

    console.log('====================================');
    console.log('DISTRITO 23 - SERVIDOR DE PRUEBAS');
    console.log('====================================');
    console.log('Servidor activo en el puerto 4000');
    console.log('Productos registrados:', products.length);
    console.log('GET /api/products');
    console.log('GET /api/products/:id');
    console.log('POST /api/products');
    console.log('====================================');

});