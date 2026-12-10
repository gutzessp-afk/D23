
# Plan de desarrollo personal — Distrito 23 (D23)

## 1. Información general

- Proyecto: Distrito 23 — Tienda de ropa urbana.
- Responsable: Jesús Alberto Rosario Cortés.
- Carrera: Ingeniería en Sistemas Computacionales.
- Institución: Tecnológico de Estudios Superiores de Chalco.
- Rol: Desarrollador.
- Metodología: Scrum y SDD.
- Sprint: Sprint 0.
- Periodo: 26 de noviembre al 10 de diciembre de 2026.
- Versión del documento personal: 2.0.
- Fecha de actualización: 9 de diciembre de 2026.
- Rama personal: jesus-alberto.
- Repositorio: https://github.com/gutzessp-afk/D23

## 2. Objetivo

Establecer y mantener actualizada la estrategia técnica
para desarrollar las funcionalidades correspondientes a
las historias SCRUM-19, SCRUM-20, SCRUM-21 y SCRUM-22.

Organizar las actividades de desarrollo, implementación,
validación, integración y documentación de mis aportaciones
al proyecto Distrito 23.

El desarrollo estará basado en la especificación personal,
los documentos oficiales del proyecto, las actividades
registradas en Jira y las referencias visuales de Google Stitch.

También se contempla una versión de demostración independiente
que permita presentar las funcionalidades desarrolladas
mientras se completa la integración con el servidor principal.

## 3. Tecnologías y herramientas

| Tecnología | Uso |
|---|---|
| React | Desarrollo de interfaces y componentes |
| Vite | Entorno de desarrollo y compilación frontend |
| React Router DOM | Navegación entre pantallas |
| CSS | Diseño visual y adaptación responsiva |
| JavaScript | Lógica de programación |
| Node.js | Ejecución del backend y servidor demo |
| Express | Servicios y rutas de la API |
| MongoDB Atlas | Almacenamiento definitivo previsto |
| MongoDB Compass | Consulta y conexión con la base de datos |
| Mongoose | Modelos y validaciones |
| JWT | Autenticación y autorización definitiva |
| bcrypt | Protección de contraseñas prevista |
| dotenv | Configuración del entorno del backend real |
| CORS | Comunicación entre frontend y backend |
| JSON | Almacenamiento local de datos de demostración |
| Postman | Herramienta prevista para pruebas de servicios |
| Git | Control de versiones |
| GitHub | Repositorio y colaboración |
| Jira | Seguimiento de actividades |
| Google Stitch | Referencia visual |
| Visual Studio Code | Desarrollo del código |
| PowerShell | Ejecución de comandos y verificaciones |
| NPM | Administración de dependencias |

### 3.1. Entorno de desarrollo utilizado

- Sistema operativo: Windows.
- Node.js: 24.20.0.
- NPM: 11.19.0.
- Vite: 8.4.0.
- Express del servidor demo: 5.3.0.
- Editor: Visual Studio Code.

No se incorporarán dependencias adicionales al sistema
definitivo sin justificación y coordinación con el equipo.

## 4. Arquitectura del sistema

El proyecto utiliza una arquitectura cliente-servidor,
separando la interfaz de usuario, la lógica del servidor
y el almacenamiento de información.

### 4.1. Arquitectura definitiva prevista

Usuario
    |
Frontend React y Vite
    |
services/api.js
    |
API REST - Express
    |
Controladores y middlewares
    |
Mongoose
    |
MongoDB Atlas

### Frontend

Responsable de:

- Mostrar el catálogo.
- Presentar la información de las prendas.
- Permitir la navegación.
- Mostrar formularios administrativos.
- Presentar mensajes de validación.
- Gestionar estados de carga y errores.
- Comunicarse con la API mediante services/api.js.
- Enviar el token de autenticación cuando corresponda.

### Backend

Responsable de:

- Recibir solicitudes HTTP.
- Validar los datos recibidos.
- Verificar autenticación y permisos.
- Consultar y modificar productos.
- Comunicarse con MongoDB.
- Devolver respuestas y mensajes de error.

### Base de datos

MongoDB almacenará los dos modelos oficiales:

- User.
- Product.

La comunicación entre las pantallas y la base de datos
se realizará exclusivamente mediante la API.

### 4.2. Arquitectura de demostración implementada

Usuario
    |
Frontend React y Vite
Puerto 5173
    |
services/api.js
    |
Servidor Express de demostración
Puerto 4000
    |
productos-respaldo.json

Debido a las dificultades de conexión con MongoDB Atlas
y a las dependencias pendientes del servidor principal,
implementé un servidor independiente para continuar
con el desarrollo del frontend.

Este servidor permite consultar y registrar productos
utilizando un archivo JSON local.

La demostración utiliza solicitudes HTTP reales entre
React y Express, aunque no utiliza la base de datos
definitiva ni la autenticación JWT real.

Esta arquitectura temporal permitió continuar con las
actividades sin modificar los datos reales del equipo.

## 5. Estructura del proyecto

### 5.1. Estructura objetivo del backend

La estructura definitiva prevista en el plan oficial es:

```text
backend/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── models/
│   │   ├── User.js
│   │   └── Product.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── product.routes.js
│   ├── middleware/
│   │   ├── verifyToken.js
│   │   ├── requireAdmin.js
│   │   └── errorHandler.js
│   └── scripts/
│       └── seedAdmin.js
├── .env.example
└── package.json
```

Esta estructura representa el objetivo general del equipo.

Los archivos correspondientes a otros integrantes deberán
integrarse mediante coordinación y revisión de cambios.

### 5.2. Estructura principal de mi rama

```text
D23/
├── README.md
├── README-DEMO.md
├── AGENTS.md
├── docs/
│   └── constitution.md
├── specs/
│   └── 001-tienda-mvp/
│       ├── spec.md
│       ├── plan.md
│       └── tasks.md
├── backend/
│   └── src/
│       ├── models/
│       │   └── Product.js
│       ├── controllers/
│       │   └── productController.js
│       └── routes/
│           └── product.routes.js
├── demo/
│   ├── package.json
│   ├── package-lock.json
│   ├── prueba-catalogo.js
│   └── productos-respaldo.json
├── frontend/
│   ├── public/
│   │   └── products/
│   │       ├── catalog/
│   │       ├── originals/
│   │       ├── street/
│   │       └── limited/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── Navigation.css
│   │   ├── assets/
│   │   │   └── logo-d23.jpeg
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductCard.css
│   │   │   ├── ProductForm.jsx
│   │   │   ├── DropCountdown.jsx
│   │   │   └── DropCountdown.css
│   │   └── pages/
│   │       ├── Inicio.jsx
│   │       ├── Catalogo.jsx
│   │       ├── Catalogo.css
│   │       ├── Coleccion.jsx
│   │       ├── Coleccion.css
│   │       ├── DetalleColeccion.jsx
│   │       ├── DetalleProducto.jsx
│   │       ├── DetalleProducto.css
│   │       ├── LimitedProduct.css
│   │       ├── Login.jsx
│   │       ├── PanelAdmin.jsx
│   │       ├── PanelAdmin.css
│   │       └── Admin/
│   │           └── ProductNew.jsx
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
└── documentacion-personal/
    ├── SPEC.md
    ├── PLAN.md
    ├── TASK.md
    ├── AGENT.md
    └── CONSTITUTION.md
```

La estructura anterior resume los archivos principales
de mis aportaciones y la organización prevista para
la documentación personal.

No representa un listado exhaustivo de todos los archivos
existentes en el repositorio.

## 6. Modelos de datos

### 6.1. Modelo User

Responsable principal: Gutz.

| Campo | Tipo | Características |
|---|---|---|
| name | String | Obligatorio |
| email | String | Obligatorio, único y normalizado |
| password | String | Hash bcrypt |
| role | String | admin o cliente |
| createdAt | Date | Automático |
| updatedAt | Date | Automático |

Este modelo permitirá establecer la relación entre los
productos y los administradores que realizan su registro.

Su implementación e integración deberán coordinarse
con el responsable de autenticación.

### 6.2. Modelo Product

Tarea relacionada: SCRUM-32.

Responsables: Jesús con Gutz.

| Campo | Tipo | Validación |
|---|---|---|
| name | String | Obligatorio, entre 2 y 80 caracteres |
| description | String | Opcional |
| category | String | Categoría permitida |
| price | Number | Mayor que cero, máximo 2 decimales |
| sizes | Array de String | Al menos una talla válida |
| stock | Number | Entero mayor o igual a cero |
| imageUrl | String | URL opcional |
| createdBy | ObjectId | Referencia obligatoria a User |
| createdAt | Date | Automático |
| updatedAt | Date | Automático |

Implementé el modelo utilizando Mongoose y la opción
timestamps para generar las fechas correspondientes.

Las validaciones fueron comprobadas mediante pruebas
aisladas del modelo.

### 6.3. Relación entre modelos

User 1 -------- N Product

Un administrador puede registrar varios productos.

Cada producto tendrá una referencia al administrador
que realizó su registro.

La existencia real del usuario relacionado deberá
comprobarse durante la integración con MongoDB.

### 6.4. Validaciones

Categorías establecidas:

- Playeras.
- Sudaderas.
- Pantalones.
- Gorras.
- Accesorios.

Tallas establecidas:

- XS.
- S.
- M.
- L.
- XL.
- XXL.
- Única.

Estas listas deberán respetar la resolución de C-03.

Los datos inválidos deberán rechazarse en el servidor,
independientemente de las validaciones del frontend.

### 6.5. Datos de demostración

Para la demostración utilicé un archivo JSON que contiene
los 24 productos iniciales de Distrito 23.

Cada registro incluye la información necesaria para
mostrar el producto en las diferentes pantallas.

Incorporé adicionalmente el campo collection.

Valores utilizados:

- catalog.
- originals.
- street.
- limited.

Este campo permite organizar las prendas en las
colecciones correspondientes.

Las rutas locales de las imágenes y el campo collection
deberán revisarse antes de integrarse al modelo definitivo.

## 7. Servicios de la API REST

Dirección base:

http://localhost:4000/api

| Método | Endpoint | Acceso definitivo | Requisito |
|---|---|---|---|
| POST | /api/auth/login | Público | RF-01, RF-02, RF-03 |
| GET | /api/products | Público | RF-07 |
| GET | /api/products/:id | Público | RF-08 |
| POST | /api/products | Administrador | RF-09, RF-12, RF-13 |
| PUT | /api/products/:id | Administrador | RF-10, RF-12, RF-13 |
| DELETE | /api/products/:id | Administrador | RF-11, RF-12 |

### 7.1. Consultar productos

Tarea: SCRUM-33.

GET /api/products

Actividades:

- Consultar los productos registrados.
- Ordenarlos por fecha de creación descendente.
- Devolver una lista de productos.
- Devolver una lista vacía cuando no existan registros.
- Mantener el servicio público.

Respuesta esperada:

- HTTP 200: Consulta correcta.
- HTTP 500: Error interno del servidor.

Resultado:

Implementé el controlador y la ruta correspondiente.

Comprobé su comportamiento mediante pruebas simuladas
y utilicé un servicio equivalente en el servidor demo.

### 7.2. Consultar un producto

Tarea: SCRUM-33.

GET /api/products/:id

Actividades:

- Buscar el producto mediante su identificador.
- Validar el identificador recibido.
- Devolver la información correspondiente.
- Informar cuando el producto no exista.

Respuestas esperadas:

- HTTP 200: Producto encontrado.
- HTTP 404: Producto no encontrado.
- HTTP 500: Error interno.

Resultado:

Implementé el servicio de consulta individual y comprobé
su comportamiento mediante pruebas simuladas.

### 7.3. Agregar productos

Servicio definitivo correspondiente a SCRUM-37,
a cargo de Gutz.

POST /api/products

El formulario de SCRUM-38 consume este servicio.

Respuestas esperadas:

- HTTP 201: Producto creado.
- HTTP 400: Datos inválidos.
- HTTP 401: Usuario no autenticado.
- HTTP 403: Usuario sin permisos.

Resultado personal:

Desarrollé el formulario y comprobé el registro de
productos mediante el servidor de demostración.

El registro definitivo del administrador creador
requiere la integración con JWT y MongoDB.

### 7.4. Editar productos

Tarea: SCRUM-40.

PUT /api/products/:id

Actividades:

- Verificar autenticación y rol.
- Localizar el producto.
- Validar los cambios.
- Actualizar la información.

Respuestas esperadas:

- HTTP 200: Producto actualizado.
- HTTP 400: Datos inválidos.
- HTTP 401: Usuario no autenticado.
- HTTP 403: Acceso denegado.
- HTTP 404: Producto no encontrado.

Resultado:

Implementé el controlador y la ruta de actualización.

Realicé pruebas simuladas para comprobar la actualización
y el rechazo de datos incorrectos.

### 7.5. Eliminar productos

Tarea: SCRUM-40.

DELETE /api/products/:id

Actividades:

- Verificar autenticación y rol.
- Localizar el producto.
- Eliminarlo conforme a la decisión C-06.
- Devolver el resultado de la operación.

Respuestas esperadas:

- HTTP 200: Producto eliminado.
- HTTP 401: Usuario no autenticado.
- HTTP 403: Acceso denegado.
- HTTP 404: Producto no encontrado.

Resultado:

Implementé el controlador y la ruta de eliminación.

Comprobé mediante pruebas simuladas la eliminación
y el manejo de productos inexistentes.

### 7.6. Protección de las operaciones

Preparé las rutas PUT y DELETE para recibir los
middlewares de autenticación y autorización.

Cuando no se proporcionan los middlewares correspondientes,
las operaciones permanecen bloqueadas y devuelven HTTP 503.

Esta decisión evita habilitar operaciones administrativas
sin los mecanismos de seguridad necesarios.

### 7.7. Servicios disponibles en la demostración

| Método | Endpoint | Estado |
|---|---|---|
| GET | /api/products | Disponible |
| GET | /api/products/:id | Disponible |
| POST | /api/products | Disponible |
| PUT | /api/products/:id | No implementado en demo |
| DELETE | /api/products/:id | No implementado en demo |
| POST | /api/auth/login | Pendiente de integración real |

El servidor de demostración no sustituye los servicios
definitivos ni sus mecanismos de seguridad.

## 8. Formato de errores

Se respetará el formato oficial de la API.

```json
{
  "message": "Mensaje para el usuario",
  "field": "campo opcional"
}
```

Ejemplo de validación:

```json
{
  "message": "El precio debe ser mayor que cero",
  "field": "price"
}
```

El campo field permite relacionar los errores con
los campos correspondientes del formulario.

Durante el desarrollo incorporé el procesamiento
de respuestas incorrectas dentro de services/api.js.

También incorporé mensajes visuales para informar
problemas de comunicación, validación y carga.

No deberán mostrarse trazas internas ni credenciales
al usuario.

## 9. Rutas del frontend

### 9.1. Rutas de la demostración

| Ruta | Componente |
|---|---|
| / | Inicio.jsx |
| /catalogo | Catalogo.jsx |
| /coleccion | Coleccion.jsx |
| /coleccion/:collectionId | DetalleColeccion.jsx |
| /producto/:id | DetalleProducto.jsx |
| /login | Login.jsx |
| /admin | PanelAdmin.jsx |
| /admin/productos/nuevo | ProductNew.jsx |

La navegación se implementó mediante React Router.

El acceso al panel administrativo de demostración
no representa una autorización definitiva.

### 9.2. Ruta administrativa pendiente

Ruta prevista:

/admin/productos/:id/editar

Componente previsto:

ProductEdit.jsx

La implementación de esta pantalla corresponde
principalmente a Carisa, con mi colaboración.

Las rutas administrativas definitivas deberán utilizar
ProtectedRoute conforme al plan oficial.

La protección del frontend no sustituye la autorización
obligatoria del backend.

## 10. Servicio de comunicación

Archivo:

frontend/src/services/api.js

El servicio centraliza las peticiones realizadas
desde los componentes de React.

Características implementadas:

- Utilización de fetch.
- Dirección de la API mediante variables de entorno.
- Envío y recepción de información JSON.
- Procesamiento de respuestas HTTP.
- Manejo de mensajes de error.
- Identificación del campo asociado a un error.
- Lectura del token almacenado en localStorage.
- Incorporación del encabezado Authorization.

El flujo utilizado es:

Componente React
    |
Solicitud mediante api.js
    |
Endpoint Express
    |
Respuesta JSON
    |
Actualización del estado
    |
Actualización de la interfaz

La centralización de las peticiones permitió evitar
la repetición de la lógica de comunicación en cada
pantalla.

### 10.1. Manejo de sesiones pendiente

El manejo definitivo de HTTP 401 deberá coordinarse
con Gutz para distinguir las credenciales incorrectas
durante el login de una sesión vencida.

Cuando corresponda a una sesión vencida:

- Eliminar el token almacenado.
- Regresar a /login.
- Mostrar "Tu sesión expiró".

Estos comportamientos todavía deberán comprobarse
con la autenticación definitiva.

## 11. Autenticación y autorización

El sistema definitivo utilizará JWT.

El token se enviará mediante:

Authorization: Bearer TOKEN

Las operaciones administrativas deberán utilizar:

- verifyToken.
- requireAdmin.

La verificación de firma, caducidad y rol deberá
realizarse en el backend.

La gestión de sesión utilizará Context API y
localStorage conforme al plan oficial.

La duración prevista del token es de una hora,
respetando la resolución de C-08.

### 11.1. Esquemas de credenciales

El plan original establece dos roles:

- Administrador.
- Cliente.

El administrador podrá realizar las operaciones
de gestión de productos.

El cliente no deberá contar con permisos para
crear, editar o eliminar prendas.

El uso definitivo de estas credenciales y sus
pruebas deberá confirmarse con el responsable
del módulo de autenticación.

### 11.2. Aportación personal

Preparé las rutas administrativas para recibir
los middlewares correspondientes.

También preparé el servicio del frontend para
enviar el token cuando se encuentre almacenado.

Realicé pruebas HTTP con autenticación simulada
para comprobar los diferentes niveles de acceso.

Resultados comprobados:

- Usuario no autenticado: HTTP 401.
- Usuario sin permisos: HTTP 403.
- Administrador autorizado: HTTP 200.
- Seguridad no configurada: HTTP 503.

Estas pruebas no representan una validación
de tokens JWT reales.

## 12. Variables de entorno

### 12.1. Frontend

Archivo frontend/.env.example:

```env
VITE_API_URL=http://localhost:4000/api
```

Este archivo permite configurar la dirección
del servidor utilizado por React.

### 12.2. Backend definitivo

Configuración de ejemplo prevista:

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/d23
JWT_SECRET=cambia-esto-por-una-clave-larga
CORS_ORIGIN=http://localhost:5173
```

Los valores reales deberán configurarse localmente.

La URI anterior es únicamente un ejemplo y no
representa las credenciales reales de MongoDB Atlas.

### 12.3. Servidor de demostración

Configuración utilizada:

- Puerto del servidor: 4000.
- Puerto del frontend: 5173.
- Origen permitido: http://localhost:5173.
- Archivo de datos: productos-respaldo.json.

Los archivos .env reales no se publicarán en GitHub.

## 13. Estrategia de diseño visual

Las interfaces toman como referencia la identidad
de Distrito 23 y los diseños de Google Stitch.

### 13.1. Identidad visual

Implementé:

- Estilo urbano, industrial y tecnológico.
- Fondos negros y grises oscuros.
- Turquesa y cian como colores de énfasis.
- Logotipo de Distrito 23.
- Tipografía de estilo urbano.
- Fotografías de prendas.
- Encabezados y pies de página.
- Elementos visuales interactivos.
- Distribución consistente de los componentes.

### 13.2. Página de inicio

Desarrollé una página principal que presenta
la identidad visual de Distrito 23.

Incluye accesos al catálogo y las colecciones,
además de elementos gráficos relacionados con
la marca.

### 13.3. Catálogo de productos

Tarea: SCRUM-34.

Utilicé ProductCard como componente reutilizable.

Cada tarjeta presenta:

- Nombre.
- Categoría.
- Precio en MXN.
- Fotografía.
- Tallas disponibles.
- Existencias.
- Acceso al detalle.

El catálogo obtiene sus datos mediante la API.

La versión inicial de demostración contiene
12 productos en el catálogo habitual.

### 13.4. Colecciones exclusivas

Desarrollé tres colecciones independientes.

| Colección | Productos |
|---|---:|
| D23 Originals | 4 |
| Street Edition | 4 |
| Limited Drop | 4 |

Cada colección utiliza los datos recibidos desde
la API y selecciona las prendas mediante el
campo collection.

El total inicial del sistema es de 24 productos.

### 13.5. Detalle de productos

Tarea oficial relacionada: SCRUM-35.

Responsable principal: Carisa.

Como aportación adicional desarrollé una pantalla
de detalle para mi versión de demostración.

La pantalla presenta:

- Fotografía.
- Nombre.
- Descripción.
- Precio.
- Tallas.
- Existencias.
- Navegación de regreso.

La integración de esta pantalla con el trabajo
de Carisa deberá coordinarse con el equipo.

### 13.6. Contador de edición limitada

Implementé un contador regresivo para los
productos de Limited Drop.

Fecha configurada:

7 de enero de 2027, 23:59:59, UTC-06:00.

El contador utiliza estados de React y un
intervalo que actualiza el tiempo restante.

Se realiza la limpieza del intervalo cuando
el componente deja de utilizarse.

Esta funcionalidad es visual y no controla
ventas ni restricciones de compra.

### 13.7. Panel administrativo

Desarrollé un panel para consultar el inventario
de demostración.

Incluye:

- Total de productos.
- Total de existencias.
- Cantidad de categorías.
- Fotografías de las prendas.
- Nombre y precio.
- Disponibilidad.
- Acceso al formulario de registro.
- Acceso al detalle de los productos.

La autenticación definitiva del panel deberá
integrarse posteriormente.

### 13.8. Formulario de productos

Tareas relacionadas: SCRUM-38 y SCRUM-41.

Utilicé ProductForm como componente reutilizable.

El formulario permite capturar:

- Nombre.
- Descripción.
- Categoría.
- Precio.
- Tallas.
- Stock.
- URL de imagen opcional.

Incorporé validaciones, mensajes de error y
estados de procesamiento durante el guardado.

La reutilización del formulario para editar
productos permanece pendiente de integración.

### 13.9. Diseño responsivo

Incorporé reglas CSS para adaptar las pantallas
a diferentes tamaños de dispositivos.

Aspectos que deberán comprobarse:

- Legibilidad de textos.
- Distribución de tarjetas.
- Navegación.
- Formularios.
- Tamaño de botones.
- Ausencia de desbordamientos horizontales.

La comprobación completa de todas las pantallas
en dispositivos móviles permanece pendiente.

### 13.10. Límites del diseño

No se incorporarán funcionalidades fuera del
alcance oficial sin aprobación del equipo.

Permanecen fuera del MVP:

- Carrito de compras.
- Pagos.
- Pedidos.
- Envíos.
- Registro público de clientes.

Las aportaciones visuales adicionales no modifican
automáticamente el alcance oficial del proyecto.

## 14. Estrategia de implementación

### Fase 1 — SCRUM-19

Fecha de entrega: 5 de diciembre de 2026.

#### SCRUM-31 — Esqueleto del frontend

Actividades:

- Revisar el repositorio.
- Configurar React y Vite.
- Organizar carpetas y componentes.
- Configurar React Router.
- Preparar services/api.js.
- Configurar variables de entorno.
- Comprobar la ejecución.

Resultado obtenido:

Frontend ejecutable y estructura inicial publicada.

Commit: 03f2430.

#### SCRUM-32 — Modelo Product

Actividades:

- Definir los campos del producto.
- Implementar validaciones de Mongoose.
- Establecer la referencia createdBy.
- Activar timestamps.
- Comprobar datos válidos e inválidos.

Resultado obtenido:

Modelo implementado y 12 pruebas aisladas correctas.

Commit: 80af043.

Pendiente:

Integración y pruebas con MongoDB Atlas y User.

#### SCRUM-33 — Servicios públicos

Actividades:

- Implementar consulta general.
- Implementar consulta por identificador.
- Ordenar los productos.
- Manejar identificadores inválidos.
- Procesar productos inexistentes.
- Comprobar respuestas HTTP.

Resultado obtenido:

Servicios implementados y ocho pruebas simuladas
correctas.

Commit: a2aae8b.

Pendiente:

Pruebas con el servidor principal y MongoDB.

#### SCRUM-34 — Pantalla del catálogo

Actividades:

- Desarrollar la interfaz.
- Crear ProductCard.
- Consumir el servicio público.
- Mostrar los productos.
- Manejar estados de carga y error.
- Permitir la navegación al detalle.

Resultado obtenido:

Catálogo implementado y comprobado con la API
de demostración.

Commit: 13b90ad.

Pendiente:

Integración definitiva y revisión del equipo.

### Fase 2 — SCRUM-20

Fecha de entrega: 7 de diciembre de 2026.

#### SCRUM-38 — Formulario de creación

Actividades:

- Crear ProductForm.
- Crear ProductNew.
- Implementar validaciones.
- Consumir POST /api/products.
- Mostrar errores.
- Bloquear temporalmente el botón Guardar.
- Comprobar el registro de productos.

Resultado obtenido:

Formulario funcional con el servidor demo.

Commit: a500d8e.

Dependencia:

SCRUM-37, correspondiente a Gutz.

Pendiente:

Registro real en MongoDB con autenticación JWT.

### Fase 3 — SCRUM-21

Fecha de entrega: 8 de diciembre de 2026.

#### SCRUM-40 — Edición y eliminación

Actividades:

- Implementar PUT /api/products/:id.
- Implementar DELETE /api/products/:id.
- Validar los datos actualizados.
- Procesar productos inexistentes.
- Preparar los middlewares de seguridad.
- Comprobar permisos administrativos.

Resultado obtenido:

Controladores y rutas implementados.

Realicé ocho pruebas simuladas de las operaciones
y ocho pruebas HTTP de autenticación y permisos
simulados.

Commits:

- f4cb43c.
- 29bc45d.

Pendiente:

Integración con los middlewares definitivos
y la base de datos real.

#### SCRUM-41 — Pantalla de edición y eliminación

Responsable principal: Carisa.

Participación: Jesús.

Actividades previstas:

- Reutilizar ProductForm.
- Cargar los datos existentes.
- Integrar el servicio de actualización.
- Integrar el servicio de eliminación.
- Solicitar confirmación antes de borrar.
- Comprobar los cambios en el catálogo.

Estado:

Pendiente de coordinación e integración.

### Fase 4 — SCRUM-22

Fecha de entrega: 9 de diciembre de 2026.

#### SCRUM-46 — Documentación y trazabilidad

Actividades:

- Relacionar las tareas con Jira.
- Relacionar las tareas con los RF y RNF.
- Establecer criterios de finalización.
- Registrar commits y Pull Requests.
- Relacionar las pruebas correspondientes.
- Mantener actualizada la documentación.

Estado:

Documentación personal en actualización.

La asignación definitiva y el cierre de la
actividad deberán comprobarse en Jira.

### Fase adicional — Diseño y demostración

Actividades realizadas:

- Desarrollo de la página principal.
- Rediseño del catálogo.
- Incorporación del logotipo.
- Incorporación de 24 fotografías.
- Preparación de 24 productos iniciales.
- Desarrollo de las colecciones.
- Desarrollo de las pantallas de detalle.
- Incorporación del contador regresivo.
- Desarrollo del panel administrativo.
- Preparación del servidor independiente.
- Elaboración de instrucciones de instalación.
- Comprobación de una instalación independiente.
- Publicación del proyecto en GitHub.

Resultado obtenido:

Versión de demostración ejecutable y publicada.

Commit: bd39f0e.

## 15. Orden de desarrollo

| Orden | Actividad | Dependencia |
|---|---|---|
| 1 | SCRUM-31 | Documentación y repositorio |
| 2 | SCRUM-32 | Modelo Product y coordinación con User |
| 3 | SCRUM-33 | Modelo Product |
| 4 | SCRUM-34 | Frontend y servicios públicos |
| 5 | SCRUM-38 | Servicio SCRUM-37 |
| 6 | SCRUM-40 | Product y seguridad |
| 7 | Diseño adicional | Componentes y servicios existentes |
| 8 | Servidor demo | Datos y endpoints de prueba |
| 9 | Prueba independiente | Frontend y servidor demo |
| 10 | Publicación | Verificación de archivos |
| 11 | SCRUM-41 | Coordinación con Carisa |
| 12 | SCRUM-46 | Requisitos, tareas y evidencias |
| 13 | Integración definitiva | Backend, MongoDB y JWT |

El orden inicial se adaptó debido a las dependencias
entre integrantes y las dificultades de conexión.

Las actividades adicionales permitieron continuar
con el desarrollo sin considerar finalizadas las
tareas pendientes de integración.

## 16. Estrategia de pruebas

Las herramientas consideradas para las pruebas son:

- Navegador.
- Postman.
- MongoDB Compass.
- Scripts de prueba con Node.js.
- Herramientas de desarrollo del navegador.
- NPM.
- PowerShell.

### 16.1. Pruebas del modelo Product

Realicé 12 pruebas aisladas para comprobar:

- Producto válido.
- Nombre obligatorio.
- Categoría inválida.
- Precio igual a cero.
- Precio con demasiados decimales.
- Ausencia de tallas.
- Talla inválida.
- Stock negativo.
- Stock decimal.
- URL inválida.
- Ausencia del administrador creador.
- Stock igual a cero permitido.

Resultado: 12 pruebas correctas.

### 16.2. Pruebas de los servicios públicos

Realicé ocho pruebas simuladas para comprobar:

- Consulta general.
- Catálogo vacío.
- Orden de los productos.
- Consulta individual.
- Producto inexistente.
- Identificador inválido.
- Error interno.
- Consulta sin autenticación.

Resultado: ocho pruebas correctas.

### 16.3. Pruebas de edición y eliminación

Realicé ocho pruebas simuladas de los controladores.

Comprobé:

- Actualización correcta.
- Actualización de producto inexistente.
- Identificador inválido al actualizar.
- Precio negativo.
- Stock negativo.
- Eliminación correcta.
- Eliminación de producto inexistente.
- Identificador inválido al eliminar.

Resultado: ocho pruebas correctas.

### 16.4. Pruebas de permisos

Realicé ocho pruebas HTTP utilizando middlewares
de autenticación simulados.

Comprobé el comportamiento de PUT y DELETE ante:

- Solicitudes no autenticadas.
- Usuarios sin permisos.
- Administradores autorizados.
- Ausencia de middlewares de seguridad.

Resultado: ocho pruebas correctas.

### 16.5. Pruebas del formulario

Comprobé:

- Campos obligatorios vacíos.
- Precio negativo.
- Precio igual a cero.
- Stock negativo.
- Stock decimal.
- Campos numéricos vacíos.
- URL de imagen inválida.
- Registro válido.
- Redirección al catálogo.
- Conservación de los datos ante errores.

Las pruebas de doble clic y todos los escenarios
de errores del servidor requieren comprobación
adicional.

### 16.6. Pruebas del frontend

Realicé las siguientes verificaciones:

- Ejecución mediante npm run dev.
- Funcionamiento de las rutas.
- Comunicación con el servidor demo.
- Visualización de las fotografías.
- Presentación de las colecciones.
- Consulta de detalles.
- Funcionamiento visual del panel.
- Revisión mediante npm run lint.
- Compilación mediante npm run build.

### 16.7. Instalación independiente

Para comprobar que el proyecto pudiera ejecutarse
en otra instalación, preparé una copia temporal.

No incluí las dependencias instaladas ni los
archivos de configuración privados.

Ejecuté npm ci en ambos proyectos.

Resultados:

| Verificación | Resultado |
|---|---|
| Dependencias del servidor demo | 65 paquetes instalados |
| Dependencias del frontend | 149 paquetes instalados |
| Auditoría del servidor demo | 0 vulnerabilidades reportadas |
| Auditoría del frontend | 0 vulnerabilidades reportadas |
| Compilación | 43 módulos procesados |
| Servidor Express | Puerto 4000 |
| Frontend Vite | Puerto 5173 |
| Productos iniciales | 24 |
| Verificación visual | Correcta |

Durante la prueba encontré un conflicto porque
el puerto 5173 estaba ocupado por otra instancia
de Vite.

Detuve la instancia correspondiente y ejecuté
el frontend desde la copia independiente.

Finalmente comprobé que la aplicación conservaba
las fotografías, el diseño y los datos.

### 16.8. Casos de aceptación pendientes

| Requisito | Caso | Estado |
|---|---|---|
| RF-07 | Catálogo con MongoDB real | Pendiente |
| RF-08 | Detalle con MongoDB real | Pendiente |
| RF-09 | Creación autenticada | Pendiente |
| RF-09 | Doble clic en Guardar | Pendiente de comprobación |
| RF-10 | Edición desde interfaz | Pendiente |
| RF-11 | Eliminación con confirmación | Pendiente |
| RF-11 | Cancelar eliminación | Pendiente |
| RF-12 | Solicitud sin JWT real | Pendiente de integración |
| RF-12 | Usuario cliente con JWT real | Pendiente de integración |
| RF-13 | Validaciones del servidor real | Pendiente de integración |

Las pruebas individuales deberán coordinarse con
Areli, responsable de las actividades oficiales
de pruebas.

Las pruebas simuladas no sustituyen las pruebas
definitivas del sistema integrado.

## 17. Control de versiones

Repositorio oficial:

https://github.com/gutzessp-afk/D23

### 17.1. Flujo original

El plan oficial establece:

main
  |
develop
  |
feature/SCRUM-numero

Inicialmente trabajé con una rama correspondiente
a SCRUM-31.

### 17.2. Flujo utilizado

Durante el desarrollo el equipo organizó el trabajo
mediante ramas personales.

Mi rama fue actualizada a:

jesus-alberto

Enlace:

https://github.com/gutzessp-afk/D23/tree/jesus-alberto

Esta organización representa una adaptación del
flujo inicialmente establecido.

La integración a develop deberá realizarse mediante
revisión y coordinación con el equipo.

### 17.3. Procedimiento de trabajo

1. Revisar el estado del repositorio.
2. Actualizar las referencias remotas.
3. Confirmar la rama personal.
4. Desarrollar los cambios.
5. Ejecutar las pruebas.
6. Revisar los archivos modificados.
7. Preparar los archivos mediante git add.
8. Realizar el commit correspondiente.
9. Publicar los cambios mediante git push.
10. Comprobar el estado de la rama.
11. Solicitar revisión mediante Pull Request.
12. Registrar evidencias en Jira.
13. Integrar los cambios cuando sean aprobados.

### 17.4. Commits realizados

| Actividad | Commit |
|---|---|
| SCRUM-31 — Frontend | 03f2430 |
| SCRUM-32 — Modelo Product | 80af043 |
| SCRUM-33 — Servicios públicos | a2aae8b |
| SCRUM-34 — Catálogo | 13b90ad |
| SCRUM-38 — Formulario | a500d8e |
| SCRUM-40 — Edición y eliminación | f4cb43c |
| SCRUM-40 — Permisos | 29bc45d |
| Diseño completo y demo | bd39f0e |

### 17.5. Publicación de la demostración

Commit:

bd39f0e

Mensaje:

Actualizar diseno completo de D23 e incorporar
demo con 24 productos

Resultados de la publicación:

- 48 archivos modificados o nuevos.
- 5717 inserciones.
- 143 eliminaciones.
- 24 fotografías incorporadas.
- 51.26 MiB enviados a GitHub.
- Rama sincronizada correctamente.
- Directorio de trabajo sin cambios pendientes
  al finalizar la publicación.

Enlace del commit:

https://github.com/gutzessp-afk/D23/commit/bd39f0e

No realicé publicaciones directas en main ni develop.

La publicación en mi rama personal no implica
que los cambios hayan sido aprobados o integrados
al sistema principal.

## 18. Estrategia de reutilización de código

Aproveché los elementos existentes que eran
compatibles con el plan del proyecto.

Elementos reutilizados:

- Configuración de React y Vite.
- React Router.
- Estructura de carpetas.
- Servicio de comunicación con la API.
- Componentes de productos.
- Formulario administrativo.
- Validaciones.
- Variables de entorno.
- Modelo Product.

Utilicé componentes reutilizables para evitar
repetir la estructura de las tarjetas de prendas.

También centralicé la comunicación con el servidor
para facilitar una futura integración con el
backend definitivo.

El código compartido deberá revisarse antes
de sustituir las aportaciones de otros integrantes.

## 19. Riesgos y medidas preventivas

| Riesgo | Medida preventiva |
|---|---|
| Retraso del backend | Coordinar dependencias con Gutz |
| Error de conexión con Atlas | Revisar red, permisos y configuración |
| Conflictos entre ramas | Revisar cambios antes de integrar |
| Diferencias entre modelos | Respetar el plan oficial |
| Error de comunicación | Verificar API, puertos y CORS |
| Exposición de credenciales | Revisar .gitignore y archivos preparados |
| Fotografías no disponibles | Utilizar rutas locales e imágenes alternativas |
| Pérdida de información demo | Conservar respaldos de los datos |
| Diferencias visuales | Mantener estilos y componentes consistentes |
| Funciones fuera del alcance | Respetar la especificación |
| Duplicación de trabajo | Coordinar actividades compartidas |
| Falta de evidencias | Registrar pruebas y commits |
| Conflicto de puertos | Detener instancias anteriores |
| Diferencias de instalación | Utilizar package-lock.json y npm ci |
| Confundir demo con producción | Documentar las limitaciones |
| Acceso administrativo inseguro | Integrar JWT y autorización real |

## 20. Aclaraciones pendientes

Las decisiones C-01 a C-08 deberán respetar
la revisión correspondiente mediante SCRUM-43.

| ID | Propuesta |
|---|---|
| C-01 | Creación inicial de administradores |
| C-02 | Rol cliente para pruebas de permisos |
| C-03 | Categorías y tallas establecidas |
| C-04 | Precios en pesos mexicanos |
| C-05 | Imagen opcional mediante URL |
| C-06 | Eliminación permanente |
| C-07 | Sin búsqueda, filtros ni paginación |
| C-08 | Token de una hora sin renovación automática |

También deberán revisarse:

- Incorporación del campo collection.
- Compatibilidad de las imágenes locales.
- Integración de los datos de demostración.
- Clasificación definitiva de las prendas.
- Protección del panel administrativo.
- Integración de las pantallas de edición.
- Aprobación de las aportaciones visuales.

El plan personal deberá actualizarse cuando
existan cambios aprobados por el equipo.

## 21. Criterios de finalización

Cada tarea deberá:

- Cumplir sus criterios de aceptación.
- Respetar los requisitos correspondientes.
- Funcionar correctamente en local.
- Contar con evidencias de prueba.
- Tener su contribución registrada en GitHub.
- Contar con un Pull Request revisado.
- Estar integrada a develop.
- Tener trazabilidad en la documentación.
- Estar marcada como Finalizado en Jira.

Las actividades probadas únicamente mediante
simulaciones no se considerarán completamente
integradas.

El cierre de una tarea deberá respetar los
criterios oficiales del equipo.

## 22. Consideraciones finales

El desarrollo se realizó de manera progresiva,
comenzando por la estructura del frontend y
continuando con el modelo de productos, servicios,
formularios y funcionalidades administrativas.

Debido a las dificultades de integración,
fue necesario adaptar el orden de trabajo.

El servidor de demostración permitió continuar
con las actividades y presentar una versión
funcional de la interfaz.

Se deberán respetar las responsabilidades
individuales, las actividades compartidas
y los acuerdos del equipo.

Este documento representa mi plan de desarrollo
personal y no sustituye el plan oficial.

## 23. Estrategia de instalación y ejecución

La versión de demostración publicada incluye
los archivos necesarios para instalar y ejecutar
el proyecto desde otra computadora.

### 23.1. Requisitos

- Node.js 24.
- NPM.
- Visual Studio Code.
- Navegador web.
- Puertos 4000 y 5173 disponibles.

### 23.2. Descargar el proyecto

Acceder a:

https://github.com/gutzessp-afk/D23/tree/jesus-alberto

Seleccionar Code y Download ZIP.

Descomprimir el archivo y abrir la carpeta
principal en Visual Studio Code.

### 23.3. Ejecutar el servidor demo

Primera terminal:

```powershell
cd demo
npm ci
npm start
```

### 23.4. Ejecutar el frontend

Segunda terminal desde la carpeta principal:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev -- --host localhost --port 5173 --strictPort
```

### 23.5. Acceder a la aplicación

http://localhost:5173/

Las instrucciones también están disponibles
en README-DEMO.md.

La demostración no requiere credenciales de
MongoDB Atlas.

No es necesario descargar las fotografías
por separado.

## 24. Estrategia de integración definitiva

Para completar la integración con el sistema
principal será necesario:

1. Revisar las aportaciones de los integrantes.
2. Confirmar la estructura definitiva del backend.
3. Resolver la conexión con MongoDB Atlas.
4. Configurar las variables de entorno privadas.
5. Integrar los modelos User y Product.
6. Integrar los servicios de autenticación.
7. Comprobar la generación y validación de JWT.
8. Integrar los middlewares de seguridad.
9. Comprobar los dos roles establecidos.
10. Integrar el servicio definitivo de creación.
11. Revisar el campo collection y las imágenes.
12. Integrar la edición y eliminación.
13. Comprobar las operaciones CRUD reales.
14. Verificar el catálogo y el panel administrativo.
15. Ejecutar las pruebas de aceptación.
16. Registrar las evidencias correspondientes.
17. Solicitar revisión mediante Pull Request.
18. Integrar los cambios aprobados a develop.
19. Actualizar las actividades en Jira.

Antes de registrar productos de prueba en
MongoDB deberá confirmarse el entorno autorizado
por el equipo.

No deberán modificarse ni eliminarse registros
reales sin coordinación previa.

## 25. Experiencia personal

Al elaborar mi plan de desarrollo comprendí
la importancia de organizar las actividades
antes de comenzar a programar.

Inicialmente establecí un orden para desarrollar
el frontend, el modelo de productos y los servicios
de consulta.

Sin embargo, durante el proyecto encontré que
algunas actividades dependían directamente de
las aportaciones de mis compañeros.

Una de las principales dificultades fue establecer
la conexión con MongoDB Atlas.

Intenté realizar la conexión mediante las
herramientas correspondientes, pero encontré
problemas que impedían comprobar las operaciones
con la base de datos real.

Para evitar detener completamente mi trabajo,
decidí realizar pruebas aisladas del modelo
Product y de los controladores.

Posteriormente desarrollé un servidor de
demostración utilizando Node.js, Express y
un archivo JSON.

Esta decisión me permitió comprobar la
comunicación entre el frontend y el backend
mediante solicitudes HTTP, aunque todavía
no estuviera disponible la integración definitiva.

Durante el desarrollo del frontend aprendí
a organizar las pantallas mediante componentes
reutilizables y a centralizar las peticiones
en un servicio.

También trabajé en el diseño visual de la
aplicación, incorporando fotografías, estilos,
colecciones y un panel administrativo.

Una dificultad adicional fue asegurar que
las fotografías y los datos no dependieran
únicamente de los archivos existentes en
mi computadora.

Para resolverlo incorporé los recursos al
repositorio y realicé una instalación desde
una copia independiente.

Esta prueba me permitió comprobar que el
proyecto podía ejecutarse utilizando los
archivos que serían publicados en GitHub.

El uso de Git también me permitió mantener
un registro de mis avances y separar las
aportaciones realizadas en diferentes etapas.

Comprendí que publicar código no significa
que una tarea esté completamente terminada,
ya que también deben realizarse pruebas,
revisiones e integración con el trabajo
de los demás integrantes.

En un futuro proyecto buscaría comprobar
la conexión con la base de datos desde las
primeras etapas y establecer con mayor
anticipación los contratos de comunicación
entre el frontend y el backend.

También procuraría mantener actualizadas
las evidencias y la documentación conforme
avance cada actividad.

## 26. Resultados y estado del plan

| Actividad | Estado |
|---|---|
| Estructura del frontend | Implementada |
| Modelo Product | Implementado y probado aisladamente |
| Servicios públicos | Implementados y probados de forma simulada |
| Formulario de registro | Comprobado con servidor demo |
| Controlador de actualización | Implementado y probado de forma simulada |
| Controlador de eliminación | Implementado y probado de forma simulada |
| Permisos administrativos | Probados con autenticación simulada |
| Diseño de Distrito 23 | Implementado en mi rama |
| Catálogo y colecciones | Comprobados |
| Fotografías | 24 incorporadas |
| Productos iniciales | 24 registrados en demo |
| Contador regresivo | Implementado |
| Panel administrativo | Implementado para demostración |
| Servidor independiente | Comprobado |
| Instalación independiente | Comprobada |
| Compilación del frontend | Correcta |
| Publicación en GitHub | Completada |
| Integración con MongoDB Atlas | Pendiente |
| Autenticación JWT definitiva | Pendiente en mi rama |
| Edición y eliminación desde interfaz | Pendiente |
| Revisión e integración a develop | Pendiente de confirmación |
| Actualización de evidencias en Jira | Pendiente de confirmación |

Los resultados anteriores corresponden a mis
aportaciones y pruebas realizadas hasta la
fecha de actualización.

La versión de demostración representa un
avance funcional del proyecto, pero no
sustituye la integración definitiva del
sistema ni las pruebas oficiales del equipo.
