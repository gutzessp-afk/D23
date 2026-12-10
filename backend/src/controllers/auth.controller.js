import jwt from 'jsonwebtoken'

import { authenticate } from '../repositories/userRepository.js'

export async function login(req, res) {
  try {
    const { email, password } = req.body ?? {}

    // RF-01: si falta un dato, se dice cuál
    const missingEmail = typeof email !== 'string' || !email.trim()
    const missingPassword = typeof password !== 'string' || !password.trim()

    if (missingEmail && missingPassword) {
      return res.status(400).json({ message: 'El correo y la contraseña son obligatorios', field: 'email' })
    }

    if (missingEmail) {
      return res.status(400).json({ message: 'El correo es obligatorio', field: 'email' })
    }

    if (missingPassword) {
      return res.status(400).json({ message: 'La contraseña es obligatoria', field: 'password' })
    }

    const user = await authenticate(email, password)

    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' })
    }

    const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    })

    return res.status(200).json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    })
  } catch (error) {
    // No se registran credenciales ni detalles internos.
    console.error('Error en POST /api/auth/login:', error.message)
    return res.status(500).json({ message: 'Error del servidor' })
  }
}
