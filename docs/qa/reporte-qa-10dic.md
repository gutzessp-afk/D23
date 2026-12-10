# Reporte de QA — D23 · 10 dic 2026

> **Rama:** `fix/SCRUM-39-qa-10dic` (desde `develop` en `3c2b82f`, "Merge PR #6")
> **Fuentes:** `docs/constitution.md` → `spec.md` v0.3 → `plan.md` v1.1 → `tasks.md` → `AGENTS.md` / `README.md`
> **Entorno:** backend en `localhost:3000` con MongoDB Atlas (base `D23`), frontend Vite en `localhost:5173`.
> **Cómo se probó:**
> - **BD y API:** con scripts temporales de Node (`fetch` y los modelos de Mongoose), fuera del repositorio.
> - **Pantallas:** con Chrome headless controlado por CDP. Playwright no está instalado y no se agregaron dependencias.
> - **Ancho móvil:** 375 px.
>
> No se muestran secretos. Todos los datos de prueba se borraron: al final quedan **24 productos y 1 admin**.

## 1. Resumen

| | Casos |
|---|---|
| Total revisados | **62** (BD 12 · API 21 · UI 19 · SDD 10) |
| ✅ Pasaron sin cambios | **51** |
| 🔧 Fallaron y se corrigieron | **9** (API-3, API-14, API-15, UI-3, UI-4, UI-7, UI-10, SDD-5, SDD-7) |
| ❌ Siguen fallando | **0** |
| ❓ Pregunta para Gutz (no se decide con la spec) | **2** (SDD-6, SDD-10) |

Después de cada corrección se repitió su sección completa: BD + API (33 casos) y UI (19 casos). `npm run lint` y `npm run build` pasan sin errores.

## 2. Tabla de resultados

### Base de datos (MongoDB Atlas)

| # | Resultado | Nota |
|---|---|---|
| BD-1 | ✅ | Solo `products` y `users`. |
| BD-2 | ✅ | El correo está en minúsculas, `role: "admin"` y el hash empieza con `$2b$10$`. No hay texto plano. |
| BD-3 | ✅ | `User.find()` no trae `password`. |
| BD-4 | ✅ | El índice único de `email` existe. Un duplicado falla con `E11000`. |
| BD-5 | ✅ | 24/24 tienen `createdBy` = admin, `createdAt` y `updatedAt`. |
| BD-6 | ✅ | 24/24 pasan `validate()`. |
| BD-7 | ✅ | Reparto `catalog` 12 · `originals` 4 · `street` 4 · `limited` 4. |
| BD-8 | ✅ | Las 24 `imageUrl` existen en `frontend/public/products/`. |
| BD-9 | ✅ | `populate('createdBy')` trae al admin, sin `password`. |
| BD-10 | ✅ | El producto de API-11 queda guardado con `createdBy` del admin del token. |
| BD-11 | ✅ | Después del DELETE de API-17 el documento ya no existe (borrado físico). |
| BD-12 | ✅ | Repetir `seed` y `seed:products` no duplica nada ("El administrador ya existe" / "Ya hay N productos"). |

### API

| # | Resultado | Nota |
|---|---|---|
| API-1 | ✅ | 200 con `token` y `user { id, name, email, role }`. |
| API-2 | ✅ | `"  Admin@D23.com "` entra igual que en minúsculas. |
| API-3 | 🔧 | Antes decía "Correo y contraseña son obligatorios" para cualquier caso. Ahora: "El correo es obligatorio" / "La contraseña es obligatoria" / "El correo y la contraseña son obligatorios", con `field`. |
| API-4 | ✅ | 401 "Credenciales inválidas", sin token. |
| API-5 | ✅ | El mismo 401 y el mismo texto que API-4. |
| API-6 | ✅ | El payload solo trae `sub, role, iat, exp`, y `exp - iat = 3600`. |
| API-7 | ✅ | 401 "No autenticado". |
| API-8 | ✅ | Token alterado, `falso.token.123`, `Bearer abc` y `Basic abc`: todos 401 "No autenticado". |
| API-9 | ✅ | 401 "Token expirado". |
| API-10 | ✅ | `alg: none` y token firmado con otra clave: 401. |
| API-11 | ✅ | 201, sin `createdBy` ni `__v`. |
| API-12 | ✅ | 200; el de API-11 sale primero, en orden `createdAt` desc y sin `createdBy`. |
| API-13 | ✅ | 200 / 404 / 404 "Producto no encontrado". |
| API-14 | 🔧 | Antes `0` y `-50` decían "…mayor a 0 y tener máximo 2 decimales", y `"abc"` mostraba el error interno de Mongoose ("Cast to Number failed… for model Product"). Ahora `0`, `-50` y `"abc"` dicen "El precio debe ser mayor que 0" y `10.999` dice "El precio puede tener máximo 2 decimales". Todos con `field: "price"`. |
| API-15 | 🔧 | `stock: "abc"` mostraba el error interno de Mongoose, y una talla inválida daba `field: "sizes.0"`. Ahora: "El stock debe ser un número entero" y `field: "sizes"`. Nombre, categoría, tallas, stock y precio vacíos, stock `-1` o `2.5` y categoría fuera de la lista ya pasaban. |
| API-16 | ✅ | 200 / 400 `price` / 404. |
| API-17 | ✅ | 200 "Producto eliminado correctamente" / 404. |
| API-18 | ✅ | El usuario `cliente` inicia sesión. POST, PUT y DELETE dan 403 "Acceso denegado" y la base queda idéntica. Usuario borrado al final. |
| API-19 | ✅ | `createdBy` y `_id` del body se ignoran en POST y PUT. |
| API-20 | ✅ | 400 "JSON inválido" (también en login) / 404 "Ruta no encontrada", sin trazas. |
| API-21 | ✅ | Para `Origin: http://evil.test` la respuesta trae `Access-Control-Allow-Origin: http://localhost:5173`, nunca el origen extraño ni `*`, así que el navegador la bloquea. Ver pregunta 5. |

### Pantallas

| # | Resultado | Nota |
|---|---|---|
| UI-1 | ✅ | Inicio con logo. El catálogo muestra 12 prendas con nombre, categoría y precio, en el mismo orden que el API (más reciente primero). |
| UI-2 | ✅ | Con `GET /api/products` → `[]` (respuesta interceptada en el navegador, la base no se tocó) aparece "Aún no hay productos". |
| UI-3 | 🔧 | En las 12 prendas de colección el detalle mostraba solo "STREET EDITION" y no la categoría (RF-08). Ahora muestra "STREET EDITION / Sudaderas". Nombre, descripción, precio, tallas y stock ya se veían. |
| UI-4 | 🔧 | Una prenda normal con stock 0 ya mostraba "Agotado". Una prenda Limited con stock 0 decía "EDICIÓN AGOTADA"; ahora dice "Agotado · edición terminada". La tarjeta del catálogo muestra "Agotado". |
| UI-5 | ✅ | "Producto no encontrado". |
| UI-6 | ✅ | Las 3 rutas de admin mandan a `/login`. |
| UI-7 | 🔧 | Con el login vacío decía "Completa todos los campos", sin decir qué falta (RF-01). Ahora dice "Ingresa tu correo y tu contraseña", "Ingresa tu correo" o "Ingresa tu contraseña". Con un correo inválido sale "Correo no válido" y con una contraseña mala "Correo o contraseña incorrectos". Nunca entra. |
| UI-8 | ✅ | Llega a `/admin` y `d23.token` queda guardado. |
| UI-9 | ✅ | Error junto a nombre, categoría, precio, stock y tallas. |
| UI-10 | 🔧 | Decía "Ingresa un precio mayor a cero con máximo dos decimales."; ahora dice "El precio debe ser mayor que 0". |
| UI-11 | ✅ | Con doble clic en Guardar se crea **1** sola prenda y aparece en el catálogo. |
| UI-12 | ✅ | Precio $249.90 y stock 0 se ven en el panel ("Agotado") y en el detalle. |
| UI-13 | ✅ | Guardar una prenda borrada desde otra pestaña muestra "Producto no encontrado". Abrir su edición después, también. |
| UI-14 | ✅ | Pide confirmar; con Cancelar no cambia nada (el API sigue dando 200). |
| UI-15 | ✅ | Con Aceptar desaparece del panel y del catálogo (el API da 404). |
| UI-16 | ✅ | Con token falso y con token caducado: vuelve a `/login` con "Tu sesión expiró", borra el token y la prenda no se toca. |
| UI-17 | ✅ | Cerrar sesión borra `d23.token` y `d23.user`. `/admin` vuelve a mandar a `/login`. |
| UI-18 | ✅ | 0 errores de JavaScript. Solo hay errores de red esperados: el 401 de UI-7 y UI-16, y el 404 de UI-5 y UI-13. |
| UI-19 | ✅ | A 375 px ninguna pantalla se sale (`scrollWidth` = 375). La tabla del panel se desliza de lado dentro de su caja. Todos los textos están en español. |

### Proceso SDD y código

| # | Resultado | Nota |
|---|---|---|
| SDD-1 | ✅ | Coincide con `plan.md` §5. Diferencias que no rompen nada: `backend/src/scripts/data/productos.json`, `frontend/src/assets/`, los `.css` de cada página y `documentacion-personal/` en la raíz (de Jesús). El plan no lista ninguno de los cuatro. Además, `DropCountdown.jsx` existe pero ninguna pantalla lo usa. |
| SDD-2 | ✅ | El backend usa exactamente las 6 librerías del plan. Las del frontend también coinciden. Las de desarrollo `@vitejs/plugin-react`, `@types/react(-dom)` y `globals` vienen de la plantilla de Vite, pero el plan no las nombra (pregunta 6). |
| SDD-3 | ✅ | `.env` está ignorado en `backend/` y `frontend/`, y nunca se subió. En el historial de todas las ramas solo hay placeholders (`USUARIO:CONTRASENA`, `cambia-esto-…`, `reemplaza-…`). |
| SDD-4 | ✅ | En `frontend/src` no hay `fetch` ni nada de Mongo fuera de `services/api.js`. |
| SDD-5 | 🔧 | `Login.jsx` (`correo`, `contrasena`, `validar`, `IconoCorreo`, `FRASES_CINTA`…) y los seeds (`existe`, `productos`) pasaron a inglés. Siguen en español los nombres de página que dicta el plan (pregunta 3). |
| SDD-6 | ❓ | Hay funciones fuera de la spec. No se borraron (ver pregunta 1). |
| SDD-7 | 🔧 | "Credenciales inválidas", "No autenticado", "Token expirado", "Acceso denegado", "Tu sesión expiró", "Aún no hay productos", "Producto no encontrado" y "Agotado" ya eran iguales. Se corrigieron dos: RF-01 (qué dato falta) y RF-13 (precio). |
| SDD-8 | ✅ | `npm run lint` y `npm run build` sin errores. |
| SDD-9 | ✅ | Los 13 RF tienen prueba (ver matriz). |
| SDD-10 | ❓ | C-01..C-08 siguen "Propuesta · pendiente de aprobación" (SCRUM-43). Solo se reporta. |

## 3. Matriz de trazabilidad

| RF | Historia | Tareas SCRUM | Archivo(s) | Casos | Estado |
|---|---|---|---|---|---|
| RF-01 Iniciar sesión | H1 | 25, 29 | `auth.controller.js`, `userRepository.js`, `Login.jsx` | API-1, API-2, API-3, UI-7, UI-8 | ✅ (🔧 API-3, UI-7) |
| RF-02 Token 1 h | H1 | 25 | `auth.controller.js` | API-6, API-9 | ✅ |
| RF-03 Datos incorrectos | H1 | 25 | `auth.controller.js`, `userRepository.js` | API-4, API-5, UI-7 | ✅ |
| RF-04 Contraseñas cifradas | H1 | 24 | `User.js`, `seedAdmin.js` | BD-2, BD-3 | ✅ |
| RF-05 Rutas protegidas | H2 | 27 | `verifyToken.js`, `PrivateRoute.jsx` | API-7, API-8, API-9, API-10, UI-6 | ✅ |
| RF-06 Cerrar sesión | H3 | 30 | `AuthContext.jsx`, `services/api.js`, `App.jsx` | UI-16, UI-17 | ✅ |
| RF-07 Lista | H4 | 33, 34 | `productController.js` (`getProducts`), `Catalogo.jsx` | API-12, UI-1, UI-2 | ✅ |
| RF-08 Detalle | H4 | 33, 35 | `productController.js` (`getProductById`), `DetalleProducto.jsx` | API-13, UI-3, UI-4, UI-5 | ✅ (🔧 UI-3, UI-4) |
| RF-09 Crear | H5 | 37, 38 | `productController.js` (`createProduct`), `ProductForm.jsx`, `ProductNew.jsx` | API-11, API-19, BD-10, UI-11 | ✅ |
| RF-10 Editar | H6 | 40, 41 | `productController.js` (`updateProduct`), `ProductEdit.jsx` | API-16, UI-12, UI-13 | ✅ |
| RF-11 Eliminar | H6 | 40, 41 | `productController.js` (`deleteProduct`), `PanelAdmin.jsx` | API-17, BD-11, UI-14, UI-15 | ✅ |
| RF-12 Solo admin | H6 (H2 en `tasks.md`) | 27, 40 | `requireAdmin.js`, `product.routes.js` | API-7, API-18 | ✅ |
| RF-13 Validación | H5 | 32, 37, 38 | `Product.js`, `productController.js` (`validationError`), `ProductForm.jsx` | API-14, API-15, API-16, BD-6, UI-9, UI-10 | ✅ (🔧 API-14, API-15, UI-10) |

## 4. Correcciones hechas (un commit cada una)

| Commit | Archivo(s) | Qué cambió | Por qué |
|---|---|---|---|
| `SCRUM-25` | `backend/src/controllers/auth.controller.js`, `frontend/src/pages/Login.jsx` | El 400 del login dice qué dato falta y manda `field`. La pantalla avisa qué campo está vacío. | RF-01: "indica qué dato falta". |
| `SCRUM-37` | `backend/src/models/Product.js`, `backend/src/controllers/productController.js` | El validador del precio se dividió en dos: mayor que 0 con el texto exacto de la spec, y máximo 2 decimales. Precio, stock y talla tienen mensajes de conversión propios (opción `cast`). `sizes.0` → `sizes`. Cualquier otro error de conversión responde "El valor de este campo no es válido". | RF-13 (texto exacto y "indica el campo con error"); RNF-02 (no mostrar detalles internos). |
| `SCRUM-38` | `frontend/src/components/ProductForm.jsx` | El mensaje del precio es igual al de la spec y al del servidor; los decimales tienen aviso aparte. | RF-13. |
| `SCRUM-35` | `frontend/src/pages/DetalleProducto.jsx` | La categoría se muestra siempre ("COLECCIÓN / Categoría"). Una prenda Limited con stock 0 muestra "Agotado". | RF-08. |
| `SCRUM-29` | `frontend/src/pages/Login.jsx`, `backend/src/scripts/seedAdmin.js`, `seedProducts.js` | Los identificadores pasaron a inglés (y en el login, los ids de los campos son ahora `email` y `password`). No cambia ningún comportamiento ni ningún texto visible. | Constitución 12. |

No se cambiaron la estructura de los modelos ni las rutas del API, así que `plan.md` sigue vigente: el formato `{ message, field? }` ya estaba en §3.

## 5. Preguntas para Gutz

1. **SDD-6: funciones fuera de la spec.** ¿Se agregan a la spec (y a §5) o se quitan?
   - Página de Inicio.
   - Colecciones: `/coleccion`, `/coleccion/:collectionId` y el campo `collectionId`. Este campo está en `plan.md` v1.1, pero no en la spec.
   - Contador "Venta por tiempo limitado" en el detalle Limited (`LimitedTimer`): cuenta 30 días fijos y no depende de ningún dato.
   - Aviso "¡Solo quedan N unidades!".
   - Componente `DropCountdown.jsx` (está en el plan, pero no se usa).
   - Decoración del login: chips "Envíos a todo México" y "Edición limitada · 23 piezas", "En vivo · Drop 001", y enlaces a redes con `href="#"`.
2. **SDD-10: aclaraciones sin aprobar.** C-01..C-08 siguen *pendientes de aprobación de Carisa* (SCRUM-43) y la demo es hoy. ¿Se aprueban antes de presentar?
3. **Nombres de página en español.** `Inicio`, `Catalogo`, `Coleccion`, `DetalleColeccion`, `DetalleProducto` y `PanelAdmin` los dicta `plan.md` §5, pero la Constitución 12 pide identificadores en inglés. ¿Se renombran o se anota la excepción en el plan?
4. **Textos que la spec no fija.** Los elegí yo; ¿los apruebas?
   - Login: "El correo es obligatorio", "La contraseña es obligatoria", "El correo y la contraseña son obligatorios", "Ingresa tu correo", "Ingresa tu contraseña".
   - Precio: "El precio puede tener máximo 2 decimales".
   - Genérico: "El valor de este campo no es válido".
5. **CORS (API-21).** El servidor siempre responde `Access-Control-Allow-Origin: http://localhost:5173`, y con eso el navegador bloquea otros orígenes, como pide plan §7. ¿Te basta así o prefieres que no mande la cabecera a orígenes extraños?
6. **Dependencias de desarrollo.** ¿Se agregan a la tabla de plan §6 `@vitejs/plugin-react`, `@types/react`, `@types/react-dom` y `globals`, que vienen de la plantilla de Vite?

## 6. Listo para la demo (spec §11)

| Punto de la demo | Estado | Casos |
|---|---|---|
| Inicio de sesión correcto | ✅ | API-1, UI-8 |
| Inicio de sesión incorrecto | ✅ | API-4, API-5, UI-7 |
| Rechazo sin token o con token inválido | ✅ | API-7, API-8, API-9, API-10, UI-6, UI-16 |
| Crear producto | ✅ | API-11, UI-11 |
| Editar producto | ✅ | API-16, UI-12 |
| Eliminar producto | ✅ | API-17, UI-14, UI-15 |
| Catálogo visto por un visitante | ✅ | API-12, UI-1, UI-3 |

En cuanto al **código**, los 13 RF cumplen la spec y tienen prueba. La parte de **proceso** de §11 no se pudo verificar desde el código: PR revisado por un compañero, tickets en Done en Jira y casillas de `tasks.md` (siguen sin marcar).

## 7. Recordatorios (no los hice)

- Cambiar en Atlas (Database Access) la contraseña del usuario de Mongo que salió en capturas el 7 dic, y actualizar el `.env` de cada compañero.
- Unir el PR #5 (`develop` → `main`) y cerrar el PR #2 de Beto, solo cuando tú lo apruebes.
- Mover las tareas en Jira.
