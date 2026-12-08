import cors from 'cors'
import express from 'express'

import adminRoutes from './routes/admin.routes.js'
import authRoutes from './routes/auth.routes.js'

const app = express()

// En desarrollo el frontend se sirve con Vite. Las peticiones normales pasan
// por el proxy de Vite, pero CORS queda restringido al mismo origen.
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)

app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' })
})

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'JSON inválido' })
  }

  console.error('Error no controlado:', error.message)
  return res.status(500).json({ message: 'Error del servidor' })
})

export default app
