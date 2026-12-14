# D23 — Tienda web de ropa urbana (MVP)

> Versión 0.3 · Sprint 0 (26 nov – 10 dic 2026) · Team D23
> Metodología: **Spec-Driven Development (SDD)** con la plantilla `mouredev/hello-sdd`, combinada con **Scrum** en Jira (proyecto TEAM D23, clave SCRUM).

## 1. Qué es el sistema

D23 es una marca de ropa urbana que hoy vende por redes sociales. La información de cada prenda (precio, tallas, existencias) se comparte a mano, se desactualiza y no hay un lugar único para consultarla.

El MVP es una **tienda web** donde:

- cualquier visitante consulta el catálogo de prendas y su detalle, sin iniciar sesión;
- solo el **administrador**, después de iniciar sesión con un token JWT, puede crear, editar y eliminar prendas.

## 2. Usuarios

| Actor             | Qué puede hacer                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| **Visitante**     | Ver la lista de productos y el detalle de cada uno.                                            |
| **Administrador** | Todo lo del visitante, además de iniciar y cerrar sesión y crear, editar y eliminar productos. |

## 3. Alcance del MVP (límites)

**Dentro del alcance**

- Login del administrador con correo y contraseña; token JWT que caduca en 1 hora.
- Rutas privadas protegidas por un middleware que verifica el token.
- Catálogo público: lista y detalle de productos.
- CRUD de productos solo para el administrador.
- Dos modelos de datos en MongoDB: **Usuario** y **Producto** (un administrador crea muchos productos).

**Fuera del alcance (este Sprint)**

- Carrito, pagos, pedidos y envíos.
- Registro público de clientes y cuentas de cliente.
- Subida de fotos, descuentos, reseñas, varias monedas.

## 4. Stack (fijado por la guía del curso)

| Capa          | Tecnología                                  |
| ------------- | ------------------------------------------- |
| Frontend      | React + Vite + React Router                 |
| Backend       | Node.js + Express                           |
| Base de datos | MongoDB con Mongoose                        |
| Autenticación | JWT (jsonwebtoken) + contraseñas con bcrypt |
| Gestión       | Jira (Scrum), Git y GitHub                  |

## 5. Cómo se trabaja (SDD + Scrum)

| Etapa             | Evidencia                                                                                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Comprender     | Este README, `spec.md` §1–4 y la épica SCRUM-5 en Jira                                                                                                                                                             |
| 2. Scrum Planning | Jira: Sprint 0 (26 nov – 10 dic 2026), historias H1–H7 (SCRUM-16..22, 23 puntos), subtareas SCRUM-23..48, responsables, Sprint Goal y DoD (SCRUM-13). Evidencia: `docs/Sprint_Planning_Sprint0_D23.pdf` (SCRUM-12) |
| 3. Especificar    | `specs/001-tienda-mvp/spec.md`, `docs/constitution.md`, `AGENTS.md`                                                                                                                                                |
| 4. Clarificar     | `spec.md` §12: C-01..C-08 con respuesta propuesta, pendiente de aprobación de Areli (SCRUM-43)                                                                                                                     |
| 5. Plan técnico   | `specs/001-tienda-mvp/plan.md` (SCRUM-45)                                                                                                                                                                          |
| 6. Descomponer    | `specs/001-tienda-mvp/tasks.md` (SCRUM-46)                                                                                                                                                                         |

- **Repositorio:** https://github.com/gutzessp-afk/D23 (creado el 27 nov 2026, SCRUM-9).
- **Diseño:** pantallas y logo de D23 hechos en Google Stitch y aprobados por el equipo (SCRUM-11).
- **Ramas:** cada integrante trabaja en su rama personal (`login-tadeo`, `jesus-alberto`, `carisa-mendez`) o en una rama `fix/SCRUM-<número>` para un ajuste puntual → Pull Request a `develop` (integración), revisado por otro compañero → `develop` se une a `main` (estable) cuando todo funciona.
- **Definition of Done (SCRUM-13):** cumple sus criterios de aceptación, el código está en GitHub y otro compañero revisó su Pull Request, funciona en local, y está en **Finalizado** en Jira.

### Reuniones grabadas

- [Primera reunión: inicio del proyecto y borrador](https://drive.google.com/file/d/1HU_V83hK2hWTPcSW3IpkZ7pl_uatJDmr/view?usp=sharing) (SCRUM-10)
- [Reunión principal: Sprint Planning del Sprint 0](https://drive.google.com/file/d/1O-CRUrZ_5FgZoCJc29N6nI4uIkuMBXD5/view?usp=sharing) (SCRUM-12)

### Reuniones del equipo (lunes, miércoles y viernes, 6:00 PM hora de México)

| Día             | Tarea en Jira                                      |
| --------------- | -------------------------------------------------- |
| Miércoles 2 dic | SCRUM-49                                           |
| Viernes 4 dic   | SCRUM-50                                           |
| Lunes 7 dic     | SCRUM-51                                           |
| Miércoles 9 dic | SCRUM-52                                           |
| Jueves 10 dic   | Presentación (SCRUM-14) y Retrospectiva (SCRUM-15) |

## 6. Equipo

| Integrante                   | Rol                                   | Responsabilidad                                                                                                               |
| ---------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Gutz (Tadeo Nicolas)         | Líder / Scrum Master                  | Login completo (H1–H3), esqueleto del backend, guardar prendas (SCRUM-37), plan.md, Sprint Review y revisión de todos los PR  |
| Jesús Alberto Rosario Cortés | Desarrollador                         | Catálogo (H4, H5): esqueleto React, modelo y lista de prendas, formulario de agregar, cambiar/borrar en el servidor; tasks.md |
| Carisa Mendez Ortiz          | Documentación SDD + pantallas simples | H6, pantalla de detalle, pantalla de editar/borrar, revisar constitution y AGENTS, Retrospectiva                              |
| Areli Maday Avendaño Vera    | Product Owner + pruebas + README      | Aprobar C-01..C-08 (SCRUM-43), pruebas manuales de cada RF y README de instalación                                            |

## 7. Estructura del repositorio

```
D23/
├── README.md
├── AGENTS.md
├── backend/               ← API Express + MongoDB
├── frontend/              ← React + Vite (fotos de prendas en public/products)
├── documentacion-personal/ ← notas SDD personales de Jesús (la versión oficial está en specs/)
├── docs/
│   ├── constitution.md
│   └── Sprint_Planning_Sprint0_D23.pdf
└── specs/
    └── 001-tienda-mvp/
        ├── spec.md
        ├── plan.md
        └── tasks.md
```

## 8. Instalación

Necesitas Node.js 22 o más nuevo y acceso a la base de MongoDB Atlas del equipo.
Todo se hace desde la **carpeta principal** del proyecto, en **una sola terminal**.

```bash
git clone https://github.com/gutzessp-afk/D23.git
cd D23
npm install                         # instala la raíz, el backend y el frontend de una vez
cp backend/.env.example backend/.env   # en Windows: Copy-Item backend\.env.example backend\.env
# Llena backend/.env: MONGODB_URI, JWT_SECRET, ADMIN_EMAIL y ADMIN_PASSWORD
npm run seed                        # crea al admin y carga las 24 prendas (solo la primera vez)
npm run dev                         # arranca la API (3000) y la tienda (5173) juntas
```

En la terminal verás las líneas del backend con `[API]` y las del frontend con `[WEB]`.
Para detener todo: `Ctrl + C`.

**¿Por qué siguen siendo dos carpetas?** Es la forma normal de un proyecto MERN y la que pide
la guía: el backend (Express + MongoDB) y el frontend (React + Vite) son dos programas que se
hablan por la API. El `package.json` de la raíz solo los instala y los arranca juntos.

No hace falta `.env` en el frontend: Vite manda `/api` al puerto 3000.

**3. Probar**

| Qué                                                                           | Dónde                       |
| ----------------------------------------------------------------------------- | --------------------------- |
| Inicio, catálogo, colecciones y detalle (públicos)                            | http://localhost:5173       |
| Iniciar sesión con el correo y contraseña de `ADMIN_EMAIL` / `ADMIN_PASSWORD` | http://localhost:5173/login |
| Panel: ver, editar y eliminar prendas                                         | http://localhost:5173/admin |
| Agregar prenda                                                                | botón **+ Agregar prenda**  |

API: `POST /api/auth/login` · `GET /api/products` · `GET /api/products/:id` ·
`POST`, `PUT /:id`, `DELETE /:id` en `/api/products` (requieren token de admin).

## 9. Visión futura (fuera de este curso)

Carrito y checkout, pagos en línea, pedidos, cuentas de cliente, promociones, drops y reportes.
