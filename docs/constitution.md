# Constitución — D23, tienda de ropa urbana

Principios innegociables. Toda spec, plan y tarea debe cumplirlos.
Versión 1.0 · 1 dic 2026.

1. **La spec manda.** Ningún comportamiento se implementa si no está en la
   spec activa (`specs/001-tienda-mvp/spec.md`). Si falta una decisión, se
   detiene el trabajo y se pregunta (fase 4, Clarificar).
2. **Stack fijo.** Backend con **Node.js + Express**, base de datos
   **MongoDB** con Mongoose, frontend con **React + Vite**. Exactamente dos
   modelos de datos: **Usuario** y **Producto**.
3. **Simplicidad primero.** No se agrega ninguna dependencia sin
   justificarla antes en `plan.md`.
4. **Frontend y backend separados.** Las pantallas nunca hablan con la base
   de datos; todo pasa por la API y, en el frontend, por
   `src/services/api.js`.
5. **El servidor valida todo.** Los datos, el token y el rol se comprueban
   en el backend. La validación del navegador es solo ayuda visual.
6. **Seguridad básica obligatoria.**
   - Las contraseñas se guardan cifradas con bcrypt, nunca tal cual.
   - El token JWT se firma con una clave del `.env` y caduca en 1 hora; el
     servidor revisa su firma y su caducidad.
   - Solo el rol administrador crea, edita o elimina productos.
   - Nunca se suben `.env` ni claves al repositorio; solo `.env.example`.
7. **Precios en pesos mexicanos (MXN)** con hasta 2 decimales.
8. **Mobile first.** Toda pantalla se diseña primero para el celular,
   siguiendo el diseño aprobado en Google Stitch.
9. **Flujo de trabajo en Git.** `main` (estable) ← `develop` (integración)
   ← `feature/SCRUM-<número>` (una rama por tarea de Jira). Nadie sube
   directo a `main` ni a `develop`; todo entra por Pull Request revisado por
   otro compañero.
10. **Definition of Done** (Jira SCRUM-13). Una tarea está terminada solo
    cuando:
    - cumple sus criterios de aceptación (los RF de la spec),
    - el código está en GitHub y otro compañero revisó su Pull Request,
    - funciona en local,
    - está movida a **Finalizado** en Jira.
11. **Trazabilidad.** Cada requisito se liga a una historia de Jira, una
    tarea de `tasks.md`, un commit o PR y una prueba.
12. **Idioma.** Código e identificadores en inglés; textos para el usuario
    y documentación en español.
