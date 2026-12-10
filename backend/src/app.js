import cors from 'cors'
import express from 'express'

import { errorHandler, notFound } from './middleware/errorHandler.js'
import { requireAdmin } from './middleware/requireAdmin.js'
import { verifyToken } from './middleware/verifyToken.js'
import authRoutes from './routes/auth.routes.js'
import { createProductRouter } from './routes/product.routes.js'

const app = express()

// En desarrollo el frontend se sirve con Vite (puerto 5173) y sus peticiones
// a /api pasan por el proxy de Vite. CORS solo acepta ese origen.
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())

app.use('/api/auth', authRoutes)
// Listar y ver detalle son públicos; crear, editar y borrar piden token de admin
app.use('/api/products', createProductRouter(verifyToken, requireAdmin))

app.use(notFound)
app.use(errorHandler)

export default app
