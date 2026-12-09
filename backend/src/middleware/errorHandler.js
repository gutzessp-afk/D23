// Formato único de error: { message, field? }. Nunca se envían trazas (RNF-02).
export function notFound(req, res) {
  res.status(404).json({ message: 'Ruta no encontrada' })
}

// Express reconoce el manejador de errores porque recibe 4 parámetros.
// eslint-disable-next-line no-unused-vars
export function errorHandler(error, req, res, next) {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'JSON inválido' })
  }

  console.error('Error no controlado:', error.message)
  return res.status(500).json({ message: 'Error del servidor' })
}
