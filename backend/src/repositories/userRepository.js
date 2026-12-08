import bcrypt from 'bcrypt'

const BCRYPT_ROUNDS = 10

function normalizeEmail(email) {
  return typeof email === 'string' ? email.trim().toLowerCase() : ''
}

const adminEmail = normalizeEmail(process.env.ADMIN_EMAIL)
const adminPassword = process.env.ADMIN_PASSWORD ?? ''

// El hash se calcula una sola vez al arrancar. La contraseña en texto plano
// nunca se conserva en memoria ni se expone fuera de este módulo.
const admin = {
  id: '1',
  email: adminEmail,
  passwordHash: adminPassword ? bcrypt.hashSync(adminPassword, BCRYPT_ROUNDS) : '',
  role: 'admin',
}

// Hash de relleno para que un correo inexistente tarde lo mismo que uno válido
// con contraseña incorrecta (evita distinguir ambos casos por tiempo).
const dummyPasswordHash = bcrypt.hashSync('d23-dummy-password', BCRYPT_ROUNDS)

/**
 * Comprueba las credenciales y devuelve el usuario público (sin contraseña)
 * o null. Es la única puerta de acceso a los datos del administrador.
 */
export async function authenticate(email, password) {
  const normalizedEmail = normalizeEmail(email)
  const userExists = Boolean(normalizedEmail) && normalizedEmail === admin.email
  const candidate = userExists ? admin : null

  const passwordMatches =
    typeof password === 'string' && password.length > 0
      ? await bcrypt.compare(password, candidate?.passwordHash || dummyPasswordHash)
      : false

  if (!candidate || !passwordMatches) {
    return null
  }

  return {
    id: candidate.id,
    email: candidate.email,
    role: candidate.role,
  }
}
