// SCRUM-27 · RF-12: solo el administrador puede crear, editar o borrar.
// Va siempre después de verifyToken.
export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Acceso denegado' })
  }

  return next()
}
