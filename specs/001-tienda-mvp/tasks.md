# Tareas — Spec 001 · MVP de la tienda D23

> **Fase SDD:** 6. Descomponer · **Versión:** v1.1 (14 dic 2026: todas las tareas marcadas como hechas, en Finalizado en Jira)
> **Origen:** [`spec.md`](./spec.md) v0.3 y [`plan.md`](./plan.md) v1.0 ·
> **Jira:** proyecto TEAM D23, clave `SCRUM`, Sprint 0 (26 nov – 10 dic 2026)
>
> Cada tarea se trabaja en la rama personal de su responsable (o en una rama
> `fix/SCRUM-<número>`) y entra a `develop` por Pull Request. Solo se marca `[x]` cuando cumple la Definition of Done
> (SCRUM-13): criterios de aceptación, PR revisado por otro compañero,
> funciona en local y está en **Finalizado** en Jira.

## Tareas de proceso (E1 y E4)

- [x] **SCRUM-9** · Crear el repositorio en GitHub · Gutz · 27 nov
- [x] **SCRUM-10** · Primera reunión: inicio del proyecto y borrador · Gutz · 26 nov
- [x] **SCRUM-11** · Diseño de pantallas en Google Stitch y logo de D23 (aprobado) · Gutz
- [x] **SCRUM-12** · Sprint Planning del Sprint 0 (aprobado) · Gutz · 28 nov
- [x] **SCRUM-13** · Definition of Done · Gutz · 28 nov
- [x] **SCRUM-49** · Reunión del equipo · todos · miércoles 2 dic, 6:00 PM
- [x] **SCRUM-50** · Reunión del equipo · todos · viernes 4 dic, 6:00 PM
- [x] **SCRUM-51** · Reunión del equipo · todos · lunes 7 dic, 6:00 PM
- [x] **SCRUM-52** · Reunión del equipo · todos · miércoles 9 dic, 6:00 PM
- [x] **SCRUM-14** · Sprint Review: presentar la tienda funcionando · Gutz · 10 dic
- [x] **SCRUM-15** · Retrospectiva · Carisa · 10 dic

## H1 · Iniciar sesión (SCRUM-16 · E2 · 5 pts · RF-01..RF-04 · 2 dic)

- [x] **SCRUM-23** · Esqueleto del backend: Express, conexión a MongoDB, errores y `.env.example` · Gutz
  - Hecho cuando: `npm run dev` arranca y se conecta a MongoDB sin errores.
- [x] **SCRUM-24** · Modelo `User` con contraseña bcrypt y script `seedAdmin` · Gutz
  - Hecho cuando: el admin existe en la base y su contraseña aparece cifrada (RF-04).
- [x] **SCRUM-25** · `POST /api/auth/login` que firma un JWT de 1 hora · Gutz
  - Hecho cuando: con datos correctos devuelve el token; con datos malos, 401 "Credenciales inválidas" (RF-01..03).
- [x] **SCRUM-26** · [Prueba] Login correcto, incorrecto, campos vacíos y contraseña cifrada · Areli (con Gutz)
  - Hecho cuando: cada caso RF-01..04 tiene resultado y captura en el comentario de Jira.

## H2 · Proteger acciones privadas (SCRUM-17 · E2 · 3 pts · RF-05, RF-12 · 2 dic)

- [x] **SCRUM-27** · Middlewares `verifyToken` y `requireAdmin` · Gutz
  - Hecho cuando: sin token o token alterado/vencido → 401; usuario no admin → 403.
- [x] **SCRUM-28** · [Prueba] Sin token, token alterado y token vencido · Areli (con Gutz)
  - Hecho cuando: los tres casos de RF-05 están registrados en Jira.

## H3 · Cerrar sesión y pantalla de login (SCRUM-18 · E2 · 1 pt · RF-06 · 2 dic)

- [x] **SCRUM-29** · Pantalla de Login en React que guarda el token · Gutz
  - Hecho cuando: al entrar con datos correctos se llega al panel de admin.
- [x] **SCRUM-30** · Botón "Cerrar sesión" y aviso de sesión vencida (401) · Gutz
  - Hecho cuando: al cerrar sesión o vencer el token se vuelve a `/login`.

## H4 · Ver catálogo y detalle (SCRUM-19 · E3 · 3 pts · RF-07, RF-08 · 5 dic)

- [x] **SCRUM-31** · Esqueleto del frontend: React + Vite, React Router y `services/api.js` · Jesús (con Gutz)
  - Hecho cuando: `npm run dev` muestra la página de inicio y las rutas responden.
- [x] **SCRUM-32** · Modelo `Product` con `createdBy → User` y validaciones de sus datos · Jesús (con Gutz)
  - Hecho cuando: no se puede guardar un producto con datos inválidos.
- [x] **SCRUM-33** · `GET /api/products` y `GET /api/products/:id` públicos · Jesús (con Gutz)
  - Hecho cuando: devuelven la lista y el detalle; id inexistente → 404.
- [x] **SCRUM-34** · Pantalla de catálogo (lista y "Aún no hay productos") · Jesús
  - Hecho cuando: se ven las prendas o el mensaje si no hay ninguna (RF-07).
- [x] **SCRUM-35** · Pantalla de detalle ("Agotado" y "Producto no encontrado") · Carisa
  - Hecho cuando: muestra todos los datos de la prenda y los dos mensajes (RF-08).
- [x] **SCRUM-36** · [Prueba] Lista, lista vacía, detalle, agotado y 404 · Areli
  - Hecho cuando: los casos de RF-07 y RF-08 están registrados en Jira.

## H5 · Agregar prendas (SCRUM-20 · E3 · 3 pts · RF-09, RF-13 · 7 dic)

- [x] **SCRUM-37** · `POST /api/products` protegido con validación · Gutz
  - Hecho cuando: el admin crea una prenda (201); datos inválidos → 400; sin token → 401.
- [x] **SCRUM-38** · Formulario para agregar prenda con mensajes de error · Jesús
  - Hecho cuando: el formulario crea la prenda y muestra cada error junto a su campo (RF-13).
- [x] **SCRUM-39** · [Prueba] Crear válido, precio inválido, campos vacíos y sin token · Areli
  - Hecho cuando: los casos de RF-09 y RF-13 están registrados en Jira.

## H6 · Cambiar y borrar prendas (SCRUM-21 · E3 · 3 pts · RF-10..RF-12 · 8 dic)

- [x] **SCRUM-40** · `PUT` y `DELETE /api/products/:id` protegidos · Jesús (con Gutz)
  - Hecho cuando: el admin edita y borra; id inexistente → 404; no admin → 403.
- [x] **SCRUM-41** · Pantalla para editar (reusa el formulario) y borrar con confirmación · Carisa (con Jesús)
  - Hecho cuando: los cambios se ven en el catálogo y borrar pide confirmar (RF-10, RF-11).
- [x] **SCRUM-42** · [Prueba] Editar, borrar, 404 y usuario no admin (403) · Areli
  - Hecho cuando: los casos de RF-10..12 están registrados en Jira.

## H7 · Documentar con SDD (SCRUM-22 · E1 · 5 pts · RNF-04 · 9 dic)

- [x] **SCRUM-43** · Revisar y aprobar las respuestas C-01..C-08 · Areli (desde el 3 dic)
  - Hecho cuando: Areli responde en Jira y `spec.md` §12 cambia de "Propuesta" a "Aprobada" con fecha.
- [x] **SCRUM-44** · Revisar `constitution.md` y `AGENTS.md` · Carisa
  - Hecho cuando: ambos coinciden con el stack y la DoD reales.
- [x] **SCRUM-45** · `plan.md`: arquitectura, endpoints, JWT, modelos y decisiones · Gutz
  - Hecho cuando: `plan.md` v1.0 está en `develop` y cubre todos los RF.
- [x] **SCRUM-46** · `tasks.md` ligado a Jira y a los RF · Jesús
  - Hecho cuando: cada SCRUM-# tiene su RF y su "Hecho cuando" (este archivo).
- [x] **SCRUM-47** · README: instalación, `.env.example` y pasos de prueba · Areli
  - Hecho cuando: un compañero sigue el README y levanta el proyecto sin ayuda.
- [x] **SCRUM-48** · Revisar los Pull Requests y acompañar al equipo · Gutz
  - Hecho cuando: todos los PR del sprint están revisados y unidos a `develop`.

## Trazabilidad RF → tareas

| RF | Tareas |
|---|---|
| RF-01..RF-04 | SCRUM-24, 25, 26 |
| RF-05 | SCRUM-27, 28 |
| RF-06 | SCRUM-29, 30 |
| RF-07, RF-08 | SCRUM-32, 33, 34, 35, 36 |
| RF-09, RF-13 | SCRUM-37, 38, 39 |
| RF-10..RF-12 | SCRUM-27, 40, 41, 42 |
| RF-14 | SCRUM-34, 35, 56, 57 |
