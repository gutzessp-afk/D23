import 'dotenv/config'
import dns from 'node:dns'
import mongoose from 'mongoose'
import User from '../models/User.js'

dns.setServers(['8.8.8.8', '1.1.1.1'])

const { MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env

try {
  await mongoose.connect(MONGODB_URI)
  const existingAdmin = await User.findOne({ email: ADMIN_EMAIL.toLowerCase().trim() })
  if (existingAdmin) {
    console.log('El administrador ya existe')
  } else {
    await User.create({ name: ADMIN_NAME || 'Administrador D23', email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' })
    console.log('Administrador creado')
  }
} catch (error) {
  console.error('Error:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}