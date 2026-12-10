# AGENTS.md — D23, tienda de ropa urbana

Reglas para quien programe en este repositorio, sea persona o IA.

## Proyecto
Tienda web de la marca D23: catálogo público de prendas y gestión de
productos (crear, editar, eliminar) solo para el administrador, con login
por token JWT.

- `backend/`: Node.js + Express + MongoDB (Mongoose).
- `frontend/`: React + Vite + React Router.
- Documentos SDD: `docs/constitution.md` y `specs/001-tienda-mvp/`
  (`spec.md`, `plan.md`, `tasks.md`).

## Comandos
Desde la carpeta principal (recomendado, una sola terminal):

| Acción | Comando en la raíz |
|---|---|
| Instalar todo | `npm install` |
| Arrancar API + tienda | `npm run dev` |
| Admin + 24 prendas de ejemplo | `npm run seed` |
| Revisar / compilar el frontend | `npm run lint` · `npm run build` |

Por carpeta (si necesitas solo una parte):

| Acción | backend/ | frontend/ |
|---|---|---|
| Instalar | `npm install` | `npm install` |
| Desarrollo | `npm run dev` | `npm run dev` |
| Crear admin inicial | `npm run seed` | — |
| Cargar prendas de ejemplo | `npm run seed:products` | — |
| Revisar código | — | `npm run lint` |
| Compilar | — | `npm run build` |

## Estilo
- JavaScript con módulos ES. Componentes de React como funciones con hooks.
- Identificadores en inglés; textos para el usuario en español.
- Errores de la API con el formato `{ message, field? }`.

## Reglas
- Antes de tocar código, lee `docs/constitution.md` y la spec activa.
- Trabaja en una rama `feature/SCRUM-<número>` creada desde `develop`.
- No añadas dependencias ni cambies los modelos sin actualizar antes
  `plan.md` (y la spec, si cambia el comportamiento).
- No modifiques `specs/` salvo que la tarea lo pida.
- Nunca subas `.env` ni claves.

## Al terminar cualquier tarea
1. Prueba en local que cumple los criterios de aceptación de su RF.
2. Abre un Pull Request hacia `develop` con la clave `SCRUM-<número>` en el
   título y pide revisión a otro compañero.
3. Cuando lo aprueben, marca la tarea en `tasks.md` y muévela a
   **Finalizado** en Jira.
