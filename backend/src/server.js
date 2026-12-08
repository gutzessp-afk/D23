import 'dotenv/config'

const requiredVariables = ['JWT_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD']
const missingVariables = requiredVariables.filter((key) => !process.env[key]?.trim())

if (missingVariables.length > 0) {
  console.error(`Faltan variables de entorno: ${missingVariables.join(', ')}`)
  console.error('Copia backend/.env.example a backend/.env y completa los valores.')
  process.exit(1)
}

// La aplicación se importa después de cargar dotenv para que el repositorio
// en memoria pueda construir al administrador con las variables de entorno.
const { default: app } = await import('./app.js')

const port = Number(process.env.PORT) || 3000

app.listen(port, () => {
  console.log(`API D23 escuchando en http://localhost:${port}`)
})
