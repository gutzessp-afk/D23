import jwt from 'jsonwebtoken'

// SCRUM-27 · RF-05: revisa firma y caducidad del token (no solo lo decodifica).
// Sin token o token alterado → 401 "No autenticado". Token vencido → 401 "Token expirado".
export function verifyToken(req, res, next) {
  const header = req.headers.authorization
  const match = typeof header === 'string' ? header.match(/^Bearer\s+(.+)$/i) : null
  const token = match?.[1]?.trim()

  if (!token) {
    return res.status(401).json({ message: 'No autenticado' })
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    })

    req.user = { id: payload.sub, role: payload.role }
    return next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expirado' })
    }

    return res.status(401).json({ message: 'No autenticado' })
  }
}
