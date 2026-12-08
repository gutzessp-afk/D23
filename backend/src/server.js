import 'dotenv/config'
import mongoose from 'mongoose'
import dns from 'node:dns'
dns.setServers(['8.8.8.8', '1.1.1.1'])

const requiredVariables = ['JWT_SECRET', 'MONGODB_URI']
const missingVariables = requiredVariables.filter((key) => !process.env[key]?.trim())

if (missingVariables.length > 0) {
  console.error(`Faltan variables de entorno: ${missingVariables.join(', ')}`)
  console.error('Copia backend/.env.example a backend/.env y completa los valores.')
  process.exit(1)
}

try {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('Conectado a MongoDB')
} catch (error) {
  console.error('No se pudo conectar a MongoDB:', error.message)
  process.exit(1)
}

const { default: app } = await import('./app.js')
const port = Number(process.env.PORT) || 3000

app.listen(port, () => {
  console.log(`API D23 escuchando en http://localhost:${port}`)
})