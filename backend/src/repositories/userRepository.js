import bcrypt from 'bcrypt'
import User from '../models/User.js'

function normalizeEmail(email) {
  return typeof email === 'string' ? email.trim().toLowerCase() : ''
}

// Para que un correo inexistente tarde lo mismo que una contraseña incorrecta
const dummyPasswordHash = bcrypt.hashSync('d23-dummy-password', 10)

export async function authenticate(email, password) {
  const normalizedEmail = normalizeEmail(email)
  const user = normalizedEmail
    ? await User.findOne({ email: normalizedEmail }).select('+password')
    : null

  const passwordMatches =
    typeof password === 'string' && password.length > 0
      ? await bcrypt.compare(password, user?.password || dummyPasswordHash)
      : false

  if (!user || !passwordMatches) return null

  return { id: user._id.toString(), name: user.name, email: user.email, role: user.role }
}