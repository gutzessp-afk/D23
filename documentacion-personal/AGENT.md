
# AGENT.md — Instrucciones de desarrollo personal D23

## 1. Información general

- Proyecto: Distrito 23 — Tienda de ropa urbana.
- Responsable: Jesús Alberto Rosario Cortés.
- Carrera: Ingeniería en Sistemas Computacionales.
- Institución: Tecnológico de Estudios Superiores de Chalco.
- Rol: Desarrollador.
- Metodología: Scrum y SDD.
- Sprint: Sprint 0.
- Periodo: 26 de noviembre al 10 de diciembre de 2026.
- Fecha de elaboración: 9 de diciembre de 2026.
- Versión: 1.0.
- Rama personal: jesus-alberto.
- Repositorio: https://github.com/gutzessp-afk/D23

## 2. Propósito del documento

Establecer las instrucciones, reglas y procedimientos
que deberán respetarse durante el desarrollo de mis
aportaciones al proyecto Distrito 23.

Este documento sirve como guía para el desarrollo
realizado por una persona o con asistencia de
herramientas de inteligencia artificial.

Su propósito es mantener la organización del código,
respetar los requisitos del proyecto, evitar errores
y facilitar la colaboración entre los integrantes.

Este documento personal complementa el archivo
AGENTS.md oficial, pero no lo sustituye.

## 3. Descripción del proyecto

Distrito 23 es una aplicación web orientada a la
consulta y administración de prendas de ropa urbana.

El sistema definitivo contempla:

- Catálogo público de productos.
- Consulta individual de prendas.
- Autenticación mediante JWT.
- Registro de productos por administradores.
- Edición de productos.
- Eliminación de productos.
- Validación de información.
- Control de permisos.

Durante mi participación también desarrollé una
versión independiente de demostración que incluye
la identidad visual de Distrito 23, fotografías,
colecciones exclusivas y un panel administrativo.

La demostración no sustituye la implementación
definitiva del sistema.

## 4. Documentos que deben consultarse

Antes de realizar modificaciones se deberán
consultar los documentos oficiales:

- AGENTS.md.
- docs/constitution.md.
- specs/001-tienda-mvp/spec.md.
- specs/001-tienda-mvp/plan.md.
- specs/001-tienda-mvp/tasks.md.

También deberán consultarse los documentos personales:

- documentacion-personal/SPEC.md.
- documentacion-personal/PLAN.md.
- documentacion-personal/TASK.md.
- documentacion-personal/AGENT.md.
- documentacion-personal/CONSTITUTION.md.

Documentación adicional:

- README.md.
- README-DEMO.md.
- Historias y actividades registradas en Jira.

En caso de existir diferencias entre los documentos
personales y los oficiales, deberán respetarse las
decisiones aprobadas por el equipo.

## 5. Tecnologías autorizadas

### Backend

- Node.js.
- Express.
- MongoDB.
- Mongoose.
- JWT.
- bcrypt.
- dotenv.
- CORS.

### Frontend

- React.
- Vite.
- React Router.
- JavaScript.
- CSS.

### Herramientas de desarrollo

- Visual Studio Code.
- PowerShell.
- NPM.
- Git.
- GitHub.
- Jira.
- MongoDB Compass.
- Postman.
- Google Stitch.

### Entorno de demostración

- Node.js.
- Express.
- Archivos JSON.
- Recursos gráficos locales.

No deberán incorporarse nuevas tecnologías o
dependencias al sistema definitivo sin justificar
su necesidad y actualizar la documentación
correspondiente.

## 6. Reglas generales de programación

- Utilizar JavaScript con módulos ES.
- Mantener una estructura organizada de carpetas.
- Utilizar nombres descriptivos para las variables.
- Utilizar identificadores en inglés.
- Mostrar mensajes al usuario en español.
- Evitar duplicar código innecesariamente.
- Reutilizar componentes cuando sea posible.
- Mantener separadas las responsabilidades.
- Validar la información recibida.
- Manejar correctamente los errores.
- No modificar funcionalidades ajenas sin coordinación.
- Comprobar los cambios antes de publicarlos.
- Mantener actualizada la documentación.

Durante el desarrollo procuré utilizar código
comprensible y organizado para facilitar su
mantenimiento y revisión por otros integrantes.

## 7. Reglas del frontend

El frontend deberá desarrollarse mediante
componentes funcionales de React.

### 7.1. Componentes

- Separar las pantallas de los componentes reutilizables.
- Utilizar ProductCard para presentar las prendas.
- Utilizar ProductForm para los formularios.
- Centralizar las peticiones HTTP en services/api.js.
- Utilizar React Router para la navegación.
- Mantener los estilos organizados mediante archivos CSS.

### 7.2. Uso de Hooks

- Utilizar los Hooks en el nivel superior del componente.
- No utilizar Hooks dentro de condiciones o ciclos.
- Utilizar useState para administrar estados.
- Utilizar useEffect para efectos secundarios.
- Declarar correctamente las dependencias.
- Limpiar intervalos y solicitudes cuando corresponda.

### 7.3. Estados de la interfaz

Las pantallas deberán considerar:

- Carga de información.
- Consulta correcta.
- Ausencia de productos.
- Errores de comunicación.
- Productos inexistentes.
- Imágenes no disponibles.
- Procesamiento de formularios.

### 7.4. Formularios

Los formularios deberán:

- Validar los campos obligatorios.
- Mostrar mensajes de error comprensibles.
- Conservar los datos cuando ocurra un error.
- Evitar solicitudes repetidas durante el guardado.
- Informar cuando una operación no pueda realizarse.

Las validaciones del frontend no sustituyen las
validaciones obligatorias del backend.

## 8. Reglas del backend

El backend deberá mantener separadas las
responsabilidades de cada archivo.

### Modelos

Responsables de definir los datos y sus validaciones.

### Controladores

Responsables de procesar las solicitudes y ejecutar
las operaciones correspondientes.

### Rutas

Responsables de relacionar los endpoints con los
controladores y middlewares necesarios.

### Middlewares

Responsables de verificar autenticación, permisos
y otras condiciones de las solicitudes.

Durante mi participación trabajé principalmente
con los siguientes archivos:

- backend/src/models/Product.js.
- backend/src/controllers/productController.js.
- backend/src/routes/product.routes.js.

Las modificaciones deberán respetar los modelos
User y Product establecidos en el plan oficial.

No deberán agregarse nuevos modelos sin la
aprobación correspondiente.

## 9. Reglas de la API

Los servicios deberán respetar los métodos HTTP
establecidos en la especificación.

| Método | Endpoint | Operación |
|---|---|---|
| GET | /api/products | Consultar productos |
| GET | /api/products/:id | Consultar una prenda |
| POST | /api/products | Crear una prenda |
| PUT | /api/products/:id | Actualizar una prenda |
| DELETE | /api/products/:id | Eliminar una prenda |

Las consultas deberán permanecer públicas.

Las operaciones de creación, actualización y
eliminación deberán protegerse mediante los
mecanismos de autenticación y autorización.

El formato de errores deberá respetar la
estructura oficial:

```json
{
  "message": "Mensaje para el usuario",
  "field": "campo opcional"
}
```

Los servicios deberán utilizar códigos HTTP
adecuados para cada resultado.

| Código | Significado |
|---|---|
| 200 | Operación correcta |
| 201 | Registro creado |
| 400 | Datos incorrectos |
| 401 | Usuario no autenticado |
| 403 | Usuario sin permisos |
| 404 | Recurso no encontrado |
| 500 | Error interno |
| 503 | Servicio temporalmente no disponible |

El código 503 también se utiliza en mis rutas
administrativas cuando todavía no se encuentran
configurados los middlewares de seguridad.

## 10. Reglas de seguridad

- No publicar contraseñas.
- No publicar tokens JWT.
- No publicar credenciales de MongoDB Atlas.
- No publicar archivos .env reales.
- Utilizar archivos .env.example.
- Validar los datos en el servidor.
- Verificar los permisos administrativos.
- No confiar únicamente en la protección visual.
- No mostrar errores internos al usuario.
- No modificar registros reales sin autorización.
- No desactivar mecanismos de seguridad para
  facilitar una prueba.

El sistema definitivo deberá utilizar JWT para
verificar la identidad del usuario y su rol.

Las contraseñas deberán almacenarse mediante
hash bcrypt conforme al plan oficial.

Durante el desarrollo preparé las rutas PUT y
DELETE para recibir los middlewares correspondientes.

Cuando estos middlewares no se encuentran
configurados, las operaciones permanecen bloqueadas.

Esta decisión evita habilitar modificaciones
administrativas sin protección.

## 11. Reglas del diseño visual

Las interfaces deberán mantener una identidad
visual consistente con Distrito 23.

Características utilizadas en mi demostración:

- Fondos negros y grises oscuros.
- Colores turquesa y cian.
- Estilo urbano e industrial.
- Logotipo de Distrito 23.
- Fotografías de productos.
- Tipografía de estilo urbano.
- Tarjetas reutilizables.
- Botones claramente identificados.
- Navegación consistente.
- Estilos adaptables a diferentes pantallas.

Las referencias visuales de Google Stitch
deberán considerarse durante el desarrollo.

El diseño de mi demostración quedó establecido
al finalizar las modificaciones visuales.

No deberán realizarse cambios adicionales
innecesarios sin una nueva solicitud o acuerdo.

Las aportaciones visuales no modifican por sí
mismas los requisitos oficiales del MVP.

## 12. Reglas del servidor de demostración

El servidor de demostración fue desarrollado
para continuar con las actividades mientras
se resolvían las dependencias del backend real.

Archivos principales:

- demo/package.json.
- demo/package-lock.json.
- demo/prueba-catalogo.js.
- demo/productos-respaldo.json.

El servidor permite:

- Consultar productos.
- Consultar productos por identificador.
- Registrar productos de demostración.

Reglas:

- No utilizar credenciales reales.
- No conectarse a MongoDB Atlas.
- No confundir los datos de prueba con datos reales.
- No presentar la autenticación simulada como JWT real.
- Mantener los recursos gráficos dentro del proyecto.
- Conservar la información necesaria para ejecutar
  la demostración de forma independiente.

La demostración incluye inicialmente 24 productos
distribuidos de la siguiente manera:

| Sección | Productos |
|---|---:|
| Catálogo habitual | 12 |
| D23 Originals | 4 |
| Street Edition | 4 |
| Limited Drop | 4 |
| Total | 24 |

El campo collection y las rutas locales de imágenes
requieren revisión antes de incorporarse al modelo
definitivo de MongoDB.

El servidor demo no deberá utilizarse como
servidor de producción.

## 13. Comandos de desarrollo

### 13.1. Backend definitivo

Comandos previstos en AGENTS.md oficial:

```powershell
cd backend
npm install
npm run dev
```

Creación del administrador inicial:

```powershell
npm run seed
```

Estos comandos requieren que el backend definitivo
y sus dependencias se encuentren integrados.

### 13.2. Servidor de demostración

Desde la carpeta principal del proyecto:

```powershell
cd demo
npm ci
npm start
```

Puerto utilizado: 4000.

### 13.3. Frontend

Desde una segunda terminal ubicada inicialmente
en la carpeta principal del proyecto:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev -- --host localhost --port 5173 --strictPort
```

Dirección de acceso:

http://localhost:5173/

La copia del archivo .env.example deberá realizarse
durante una instalación nueva, evitando sobrescribir
configuraciones existentes sin revisión.

### 13.4. Verificaciones del frontend

```powershell
npm run lint
npm run build
```

Estos comandos permiten revisar el código y
comprobar que el frontend pueda compilarse.

## 14. Procedimiento antes de modificar código

Antes de realizar cualquier modificación:

1. Identificar la tarea correspondiente en Jira.
2. Revisar los requisitos funcionales.
3. Consultar los documentos SDD.
4. Identificar los archivos involucrados.
5. Revisar el código existente.
6. Comprobar las dependencias.
7. Confirmar la rama de trabajo.
8. Definir el cambio necesario.
9. Evitar modificaciones fuera del alcance.
10. Establecer las pruebas correspondientes.

Este procedimiento permite reducir errores y
evitar cambios que afecten el trabajo de otros
integrantes.

## 15. Uso de inteligencia artificial

Durante mi participación utilicé ChatGPT como
herramienta de apoyo para el desarrollo y la
comprensión de diferentes actividades.

La inteligencia artificial se utilizó para:

- Comprender los requisitos del proyecto.
- Organizar las actividades asignadas.
- Revisar estructuras de código.
- Elaborar y revisar componentes.
- Implementar validaciones.
- Analizar errores de programación.
- Preparar comandos de terminal.
- Diseñar elementos de la interfaz.
- Preparar pruebas.
- Revisar el control de versiones.
- Organizar la documentación personal.

### 15.1. Instrucciones para el agente

Cuando se utilice inteligencia artificial para
apoyar el desarrollo, deberá:

- Consultar los requisitos antes de generar código.
- Respetar las tecnologías establecidas.
- Revisar el código existente antes de modificarlo.
- Identificar claramente los archivos afectados.
- Explicar los cambios propuestos.
- Proporcionar código completo cuando se solicite.
- Mantener el desarrollo paso a paso.
- No modificar archivos innecesarios.
- No inventar resultados de pruebas.
- No considerar completadas actividades pendientes.
- No exponer credenciales ni información privada.
- Diferenciar las pruebas simuladas de las reales.
- Respetar las responsabilidades del equipo.
- Solicitar confirmación cuando exista una decisión
  importante que pueda afectar al proyecto.

### 15.2. Responsabilidad del desarrollador

La inteligencia artificial funciona como una
herramienta de apoyo y no sustituye la revisión
del desarrollador.

Mi responsabilidad consiste en:

- Revisar las propuestas generadas.
- Comprender el funcionamiento del código.
- Incorporar los cambios correspondientes.
- Ejecutar las pruebas.
- Revisar los resultados.
- Identificar errores.
- Verificar el cumplimiento de los requisitos.
- Registrar las contribuciones realizadas.

No deberá considerarse correcta una solución
únicamente porque fue generada por una
herramienta de inteligencia artificial.

## 16. Reglas para las pruebas

Antes de publicar una modificación se deberán
realizar las pruebas correspondientes.

### Modelo Product

Comprobar:

- Datos válidos.
- Campos obligatorios.
- Categorías permitidas.
- Precios válidos.
- Tallas permitidas.
- Stock válido.
- Referencia al administrador.

### Servicios de consulta

Comprobar:

- Consulta general.
- Consulta individual.
- Catálogo vacío.
- Identificadores inválidos.
- Productos inexistentes.
- Manejo de errores.

### Servicios administrativos

Comprobar:

- Actualización correcta.
- Eliminación correcta.
- Datos incorrectos.
- Productos inexistentes.
- Usuarios no autenticados.
- Usuarios sin permisos.
- Administradores autorizados.

### Frontend

Comprobar:

- Navegación.
- Carga de productos.
- Fotografías.
- Formularios.
- Mensajes de error.
- Compilación.
- Comunicación con la API.

Durante mi desarrollo obtuve:

| Grupo de pruebas | Resultado |
|---|---|
| Validaciones aisladas del modelo | 12 de 12 |
| Servicios públicos simulados | 8 de 8 |
| Edición y eliminación simuladas | 8 de 8 |
| Permisos HTTP simulados | 8 de 8 |
| Total de pruebas contabilizadas | 36 de 36 |

También realicé pruebas del formulario, revisión
visual, compilación e instalación independiente.

Las 36 pruebas contabilizadas no representan
pruebas completas del sistema integrado.

Las pruebas con MongoDB Atlas y JWT real
permanecen pendientes de comprobación en mi rama.

## 17. Control de versiones

El flujo original establecido por el equipo es:

main
  |
develop
  |
feature/SCRUM-numero

Inicialmente trabajé en una rama correspondiente
a SCRUM-31.

Posteriormente el equipo organizó el trabajo
mediante ramas personales.

Mi rama actual es:

jesus-alberto

Esta organización representa una adaptación
del flujo original.

Reglas de trabajo:

- Revisar el estado del repositorio.
- Confirmar la rama antes de modificar archivos.
- Actualizar las referencias remotas.
- Revisar los cambios realizados.
- Preparar únicamente los archivos correspondientes.
- Utilizar mensajes descriptivos en los commits.
- Incluir la clave SCRUM cuando corresponda.
- Publicar los cambios en la rama personal.
- No publicar directamente en main ni develop.
- Solicitar revisión mediante Pull Request.
- Resolver conflictos de forma coordinada.

### Comandos de revisión

```powershell
git status
git branch
git fetch origin --prune
git diff
git log --oneline -10
```

### Publicación de una actividad

```powershell
git add ruta-del-archivo
git commit -m "SCRUM-numero: Descripcion del cambio"
git push origin jesus-alberto
```

Los valores anteriores son ejemplos y deberán
adaptarse a la actividad correspondiente.

## 18. Registro de contribuciones

| Actividad | Commit |
|---|---|
| SCRUM-31 — Estructura frontend | 03f2430 |
| SCRUM-32 — Modelo Product | 80af043 |
| SCRUM-33 — Servicios públicos | a2aae8b |
| SCRUM-34 — Catálogo | 13b90ad |
| SCRUM-38 — Formulario | a500d8e |
| SCRUM-40 — Edición y eliminación | f4cb43c |
| SCRUM-40 — Permisos | 29bc45d |
| Diseño completo y demostración | bd39f0e |

Rama personal:

https://github.com/gutzessp-afk/D23/tree/jesus-alberto

Los commits permiten identificar las aportaciones
realizadas y mantener la trazabilidad del desarrollo.

La publicación en GitHub no representa por sí sola
la aprobación o integración definitiva del código.

## 19. Procedimiento al terminar una tarea

1. Revisar los criterios de aceptación.
2. Comprobar el funcionamiento local.
3. Ejecutar las pruebas correspondientes.
4. Revisar los archivos modificados.
5. Registrar las evidencias.
6. Realizar el commit.
7. Publicar los cambios en GitHub.
8. Solicitar revisión mediante Pull Request.
9. Atender las observaciones del equipo.
10. Integrar los cambios cuando sean aprobados.
11. Actualizar tasks.md cuando corresponda.
12. Actualizar el estado de la actividad en Jira.

Una tarea no deberá marcarse como Finalizado
si todavía incumple los criterios oficiales.

## 20. Manejo de problemas y dependencias

Cuando exista un problema técnico se deberá:

- Identificar el error.
- Revisar los mensajes de la terminal.
- Comprobar las configuraciones.
- Revisar las dependencias.
- Analizar posibles soluciones.
- Evitar modificaciones innecesarias.
- Ejecutar nuevamente las pruebas.
- Registrar la solución aplicada.

Cuando una actividad dependa de otro integrante,
deberá mantenerse la coordinación correspondiente.

Durante el desarrollo encontré dificultades
relacionadas con MongoDB Atlas y la integración
del servidor principal.

Para continuar con mis actividades utilicé
pruebas aisladas y un servidor de demostración.

También encontré conflictos entre instancias
del frontend que utilizaban el mismo puerto.

Para resolverlos identifiqué los procesos
correspondientes y liberé los puertos necesarios.

Estas soluciones permitieron continuar con el
desarrollo sin modificar las credenciales ni
los registros reales del equipo.

## 21. Experiencia personal

La elaboración de este documento me permitió
comprender la importancia de establecer reglas
claras antes de desarrollar una aplicación.

Durante el proyecto utilicé inteligencia artificial
como apoyo para comprender los requisitos,
desarrollar componentes, revisar errores y
organizar las actividades.

Sin embargo, fue necesario comprobar cada cambio
mediante la ejecución del código y las pruebas
correspondientes.

En diferentes ocasiones tuve que revisar los
archivos, modificar configuraciones y comprobar
los resultados directamente en Visual Studio Code.

Una de las dificultades principales fue que
algunas actividades dependían de funcionalidades
que estaban desarrollando mis compañeros.

También encontré problemas de conexión con
MongoDB Atlas que impedían realizar determinadas
pruebas con la base de datos real.

Decidí continuar mediante un servidor de
demostración independiente y pruebas simuladas,
sin considerar completamente integradas las
funcionalidades pendientes.

Esta experiencia me permitió comprender que
la inteligencia artificial puede facilitar el
desarrollo, pero que las decisiones y las
verificaciones deben mantenerse bajo la
responsabilidad del desarrollador.

También aprendí la importancia de utilizar
Git y GitHub para registrar las modificaciones,
mantener un historial y facilitar la colaboración.

En futuros proyectos procuraría establecer
desde el inicio reglas más claras para la
integración, las pruebas y el uso de herramientas
de inteligencia artificial.

## 22. Consideraciones finales

Este documento representa las instrucciones
personales utilizadas durante mi participación
en Distrito 23.

Su contenido complementa las reglas oficiales
del proyecto y registra las decisiones tomadas
durante el desarrollo.

Las funcionalidades de demostración deberán
distinguirse de las funcionalidades integradas
con el sistema definitivo.

La inteligencia artificial deberá utilizarse
como herramienta de apoyo, manteniendo la
revisión y responsabilidad del desarrollador.

Cualquier modificación deberá respetar los
requisitos, las responsabilidades del equipo,
las reglas de seguridad y los criterios de
finalización establecidos.
