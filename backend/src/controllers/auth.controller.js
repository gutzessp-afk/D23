import jwt from 'jsonwebtoken'

import { authenticate } from '../repositories/userRepository.js'

export async function login(req, res) {
  try {
    const { email, password } = req.body ?? {}

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password.trim()
    ) {
      return res.status(400).json({ message: 'Correo y contraseña son obligatorios' })
    }

    const user = await authenticate(email, password)

    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' })
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    })

    return res.status(200).json({
      token,
      user: { id: user.id, email: user.email },
    })
  } catch (error) {
    // No se registran credenciales ni detalles internos.
    console.error('Error en POST /api/auth/login:', error.message)
    return res.status(500).json({ message: 'Error del servidor' })
  }
}
