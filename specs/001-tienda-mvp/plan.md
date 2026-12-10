# Plan técnico — Spec 001 · MVP de la tienda D23

> **Fase SDD:** 5. Plan técnico · **Versión:** v1.3 (10 dic 2026: un solo comando en la raíz con concurrently para instalar y arrancar backend y frontend)
> **Spec de origen:** [`spec.md`](./spec.md) v0.4 · **Jira:** SCRUM-45 (H7)
> Este documento dice **cómo** se construye lo que pide la spec. Si algo de
> aquí contradice a la spec, manda la spec y este plan se corrige.

## 1. Arquitectura

```
┌──────────────────────┐   HTTP + JSON    ┌──────────────────────┐   Mongoose   ┌──────────┐
│  frontend/           │ ───────────────▶ │  backend/            │ ───────────▶ │ MongoDB  │
│  React + Vite        │  Authorization:  │  Node.js + Express   │              │ (Atlas o │
│  React Router        │  Bearer <token>  │  API REST /api/*     │ ◀─────────── │  local)  │
└──────────────────────┘ ◀─────────────── └──────────────────────┘              └──────────┘
```

- El **frontend** solo muestra pantallas y llama a la API a través de
  `src/services/api.js`. Nunca habla directo con la base de datos.
- El **backend** valida todo (datos, token y rol). La validación del
  navegador es solo ayuda visual; la que cuenta es la del servidor.
- La **base de datos** guarda dos colecciones: `users` y `products`.

## 2. Modelos de datos (Mongoose)

### User
| Campo | Tipo | Reglas |
|---|---|---|
| `name` | String | obligatorio |
| `email` | String | obligatorio, único, se guarda en minúsculas y sin espacios |
| `password` | String | obligatorio, hash bcrypt (10 rondas); nunca se devuelve en respuestas |
| `role` | String | `admin` o `cliente`; por defecto `cliente` |
| `createdAt`, `updatedAt` | Date | automáticos (`timestamps`) |

### Product
| Campo | Tipo | Reglas |
|---|---|---|
| `name` | String | obligatorio, 2–80 caracteres |
| `description` | String | opcional |
| `category` | String | `Playeras`, `Sudaderas`, `Pantalones`, `Gorras`, `Accesorios` |
| `collectionId` | String | `catalog` (por defecto), `originals`, `street` o `limited`; sección de la tienda donde aparece (pantallas de Colección) |
| `price` | Number | > 0, MXN, hasta 2 decimales |
| `sizes` | [String] | al menos una de `XS, S, M, L, XL, XXL, Única` |
| `stock` | Number | entero ≥ 0 |
| `imageUrl` | String | opcional, URL `http(s)` o ruta de `frontend/public` como `/products/...` (C-05) |
| `createdBy` | ObjectId → `User` | obligatorio; el admin que lo creó |
| `createdAt`, `updatedAt` | Date | automáticos |

**Relación:** un `User` con rol `admin` crea muchos `Product`; cada
`Product` tiene exactamente un `createdBy`.

## 3. API REST

| Método | Ruta | Protección | Respuestas | RF |
|---|---|---|---|---|
| POST | `/api/auth/login` | pública | 200 `{ token, user: { id, name, email, role } }` · 400 falta dato · 401 "Credenciales inválidas" | RF-01, RF-02, RF-03 |
| GET | `/api/products` | pública | 200 lista ordenada por `createdAt` desc | RF-07 |
| GET | `/api/products/:id` | pública | 200 producto · 404 "Producto no encontrado" | RF-08 |
| POST | `/api/products` | `verifyToken` + `requireAdmin` | 201 creado · 400 validación · 401 · 403 | RF-09, RF-12, RF-13 |
| PUT | `/api/products/:id` | `verifyToken` + `requireAdmin` | 200 actualizado · 400 · 401 · 403 · 404 | RF-10, RF-12, RF-13 |
| DELETE | `/api/products/:id` | `verifyToken` + `requireAdmin` | 200 eliminado · 401 · 403 · 404 | RF-11, RF-12 |

Formato de error único: `{ "message": "texto para el usuario", "field": "campo opcional" }`.

Mensajes elegidos en el QA (10 dic) donde la spec no fija el texto:
login "El correo es obligatorio", "La contraseña es obligatoria", "El correo
y la contraseña son obligatorios"; precio "El precio debe ser mayor que 0" y
"El precio puede tener máximo 2 decimales"; genérico "El valor de este campo
no es válido".
Nunca se envían trazas ni detalles internos (RNF-02).

## 4. Flujo de autenticación (JWT)

1. El admin envía correo y contraseña a `POST /api/auth/login`.
2. El servidor normaliza el correo, busca al usuario y compara la
   contraseña con `bcrypt.compare`. Si falla cualquiera de los dos,
   responde 401 "Credenciales inválidas" sin decir cuál (RF-03).
3. Si todo es correcto, firma un JWT con `JWT_SECRET` y `expiresIn: "1h"`.
   El token lleva solo `{ sub: userId, role }`, nunca la contraseña (RF-02).
4. El frontend guarda el token en `localStorage` y lo manda en cada
   petición privada como `Authorization: Bearer <token>`.
5. **`verifyToken`** usa `jwt.verify` (revisa firma y caducidad, no solo
   decodifica). Sin token o token alterado → 401 "No autenticado".
   Token vencido → 401 "Token expirado" (RF-05).
6. **`requireAdmin`** revisa `role === "admin"`; si no → 403 "Acceso
   denegado" (RF-12).
7. Si el frontend recibe 401, borra el token, regresa a `/login` y
   muestra "Tu sesión expiró" (RF-06).
8. "Cerrar sesión" borra el token del navegador (RF-06). No hay refresh
   token (C-08).

## 5. Estructura del repositorio

```
D23/
├── README.md · AGENTS.md
├── package.json          → solo scripts: `npm install` y `npm run dev` arrancan backend y frontend juntos
├── docs/
│   ├── constitution.md
│   └── Sprint_Planning_Sprint0_D23.pdf
├── specs/001-tienda-mvp/  spec.md · plan.md · tasks.md
├── backend/
│   ├── src/
│   │   ├── app.js            → Express, CORS, JSON, rutas, manejador de errores
│   │   ├── server.js         → conexión a MongoDB y arranque
│   │   ├── models/           → User.js, Product.js
│   │   ├── controllers/      → auth.controller.js, productController.js
│   │   ├── repositories/     → userRepository.js (busca al usuario y compara la contraseña)
│   │   ├── routes/           → auth.routes.js, product.routes.js
│   │   ├── middleware/       → verifyToken.js, requireAdmin.js, errorHandler.js
│   │   └── scripts/          → seedAdmin.js (admin inicial, C-01) · seedProducts.js (24 prendas de ejemplo)
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── main.jsx, App.jsx → rutas
    │   ├── services/api.js   → fetch + token + manejo de 401
    │   ├── context/AuthContext.jsx
    │   ├── components/       → ProductCard, ProductForm, PrivateRoute, DropCountdown
    │   └── pages/            → Inicio, Catalogo, Coleccion, DetalleColeccion, DetalleProducto,
    │                           Login, PanelAdmin, Admin/ProductNew, Admin/ProductEdit
    ├── .env.example
    └── package.json
```

**Rutas del frontend:** `/` inicio · `/catalogo` · `/coleccion` ·
`/coleccion/:collectionId` · `/producto/:id` detalle · `/login` · `/admin`
panel (lista, editar y eliminar) · `/admin/productos/nuevo` ·
`/admin/productos/:id/editar` (las de admin van dentro de `PrivateRoute`).

**Excepción a la Constitución 12:** los nombres de las páginas (`Inicio`,
`Catalogo`, `Coleccion`, `DetalleColeccion`, `DetalleProducto`, `PanelAdmin`)
se dejan en español porque coinciden con las rutas que ve el usuario. El resto
del código usa inglés.

## 6. Librerías (justificadas)

| Paquete | Dónde | Para qué |
|---|---|---|
| express | backend | servidor y rutas |
| mongoose | backend | modelos y conexión a MongoDB |
| bcrypt | backend | cifrar contraseñas (RF-04) |
| jsonwebtoken | backend | firmar y verificar el token (RF-02, RF-05) |
| cors | backend | permitir llamadas desde el frontend |
| dotenv | backend | leer variables de entorno |
| react, react-dom, vite | frontend | pantallas y servidor de desarrollo |
| react-router-dom | frontend | navegación entre pantallas |
| eslint (+ plugins de React) | frontend, solo desarrollo | revisar el código con `npm run lint` |
| @vitejs/plugin-react | frontend, solo desarrollo | Vite con React |
| @types/react, @types/react-dom | frontend, solo desarrollo | ayuda del editor |
| globals | frontend, solo desarrollo | configuración de eslint |
| concurrently | raíz, solo desarrollo | arrancar backend y frontend con un solo `npm run dev` |

No se agrega ninguna otra dependencia sin actualizar antes este plan.

## 7. Variables de entorno

`backend/.env.example`
```
PORT=3000
JWT_SECRET=reemplaza-con-una-cadena-larga-y-aleatoria
ADMIN_EMAIL=admin@d23.com
ADMIN_PASSWORD=reemplaza-con-una-contrasena-de-desarrollo
ADMIN_NAME=Administrador D23
MONGODB_URI=mongodb+srv://USUARIO:CONTRASENA@<cluster>.mongodb.net/D23
CORS_ORIGIN=http://localhost:5173
```
`frontend/.env.example` (opcional): en desarrollo Vite manda `/api` al
puerto 3000 con su proxy, así que no hace falta configurar nada.
```
# VITE_API_URL=http://localhost:3000/api
```
Los archivos `.env` reales están en `.gitignore` (RNF-01).

CORS solo permite `CORS_ORIGIN`; el navegador bloquea cualquier otro origen
(verificado en QA, API-21).

## 8. Decisiones técnicas

| # | Decisión | Por qué |
|---|---|---|
| DT-1 | Stack Node + Express + MongoDB + React/Vite | Lo exige la guía del curso. |
| DT-2 | JWT de 1 hora en `localStorage`, sin refresh token | Simple y suficiente para el MVP (C-08). |
| DT-3 | bcrypt con 10 rondas | Equilibrio entre seguridad y velocidad. |
| DT-4 | Precio como `Number` en MXN con 2 decimales | Un solo país y moneda (C-04). |
| DT-5 | Borrado físico del producto | Decisión C-06; no hay pedidos que dependan de él. |
| DT-6 | Admin creado por script `seedAdmin` | No hay registro público (C-01). |
| DT-7 | Context API para la sesión, sin Redux | Solo hay un estado global: el usuario. |
| DT-8 | Pantallas según el diseño aprobado en Google Stitch | El equipo ya aprobó el diseño y el logo (SCRUM-11). |

> DT-2, DT-4, DT-5 y DT-6 dependen de las respuestas C-01..C-08, que siguen
> **propuestas, pendientes de aprobación** (SCRUM-43). Si cambian, se
> actualiza este plan.

## 9. Estrategia de pruebas

- **Pruebas manuales por RF** (Areli), con Postman o Thunder Client y en el
  navegador, siguiendo los criterios Dado/Cuando/Entonces de la spec. Los
  resultados se registran en el comentario de cada tarea de prueba en Jira.
- **Casos obligatorios:** login correcto, incorrecto y con datos
  faltantes · sin token, token alterado y token vencido · crear válido,
  precio 0, campos vacíos · editar, eliminar, 404 · usuario no admin (403).
- Cada RF queda ligado a al menos una prueba (spec §11).

## 10. Riesgos

| Riesgo | Mitigación |
|---|---|
| Poca experiencia del equipo con Node y React | Tareas guiadas paso a paso y en pareja con Gutz. |
| El login (base de todo) se retrasa | Es lo primero, con fecha 2 dic, a cargo de Gutz. |
| Subir claves por error | `.gitignore` desde el inicio y revisión en cada PR. |
| Conflictos al unir ramas | Una rama por tarea y PR pequeños hacia `develop`. |
