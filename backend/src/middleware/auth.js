import jwt from 'jsonwebtoken'

export function requireAuth(req, res, next) {
  const header = req.headers.authorization

  if (typeof header !== 'string') {
    return res.status(401).json({ message: 'Token requerido' })
  }

  const match = header.match(/^Bearer\s+(.+)$/i)

  if (!match || !match[1].trim()) {
    return res.status(401).json({ message: 'Token requerido' })
  }

  try {
    const payload = jwt.verify(match[1].trim(), process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    })

    req.user = { id: payload.id, role: payload.role }
    return next()
  } catch {
    return res.status(401).json({ message: 'Token inválido o vencido' })
  }
}
