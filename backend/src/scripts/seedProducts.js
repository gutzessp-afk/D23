import 'dotenv/config'
import dns from 'node:dns'
import { readFile } from 'node:fs/promises'
import mongoose from 'mongoose'

import Product from '../models/Product.js'
import User from '../models/User.js'

// Carga los 24 productos del diseño de Beto (fotos en frontend/public/products).
// Uso: npm run seed:products   (antes: npm run seed para crear al admin)
dns.setServers(['8.8.8.8', '1.1.1.1'])

const { MONGODB_URI, ADMIN_EMAIL } = process.env

try {
  if (!MONGODB_URI || !ADMIN_EMAIL) {
    throw new Error('Faltan MONGODB_URI o ADMIN_EMAIL en backend/.env')
  }

  await mongoose.connect(MONGODB_URI)

  const admin = await User.findOne({ email: ADMIN_EMAIL.toLowerCase().trim() })
  if (!admin) {
    throw new Error('Primero crea al administrador con: npm run seed')
  }

  const existentes = await Product.countDocuments()
  if (existentes > 0) {
    console.log(`Ya hay ${existentes} productos; no se agregó nada`)
  } else {
    const archivo = new URL('./data/productos.json', import.meta.url)
    const productos = JSON.parse(await readFile(archivo, 'utf8'))

    await Product.insertMany(productos.map((producto) => ({ ...producto, createdBy: admin._id })))
    console.log(`Productos creados: ${productos.length}`)
  }
} catch (error) {
  console.error('Error:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
