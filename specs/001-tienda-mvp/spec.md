# Spec 001 — MVP de la tienda D23

> **Estado:** v0.4.1 (respuestas de clarificación propuestas, pendientes de aprobación de Areli) · **Sprint:** Sprint 0, 26 nov – 10 dic 2026
> **Equipo:** Team D23 (Gutz, Jesús, Carisa, Areli) · **Jira:** proyecto TEAM D23 (clave SCRUM)
> **Fase SDD:** 3. Especificar (y 4. Clarificar, ver sección final)

## 1. Problema

D23 es una marca de ropa urbana que hoy muestra y vende sus prendas por redes
sociales. La información de cada prenda (precio, tallas, existencias) se
comparte a mano en mensajes, se desactualiza rápido y no hay un lugar único
donde consultarla. Cualquier persona del equipo puede cambiar datos sin
control.

## 2. Objetivo del MVP

Dar a D23 una tienda web donde:

- cualquier persona pueda consultar el catálogo de prendas y su detalle, y
- solo el administrador, después de iniciar sesión de forma segura, pueda
  dar de alta, modificar y eliminar prendas.

## 3. Usuarios / actores

| Actor | Descripción | Qué puede hacer |
|---|---|---|
| **Visitante** | Cualquier persona que entra a la tienda, sin iniciar sesión. | Ver la lista de productos y el detalle de cada uno. |
| **Administrador** | Integrante de D23 con cuenta y rol de administrador. | Todo lo del visitante, además de iniciar y cerrar sesión, y crear, editar y eliminar productos. |

## 4. Alcance del MVP

**Dentro del alcance**

- Inicio y cierre de sesión del administrador con un token de acceso que
  caduca.
- Protección de las operaciones privadas.
- Catálogo público: lista y detalle de productos.
- Gestión de productos (crear, editar, eliminar) solo para el administrador.
- Mejoras visuales del diseño aprobado (SCRUM-11), solo de presentación y
  sin reglas de negocio nuevas: página de Inicio; secciones de Colección
  (Catálogo habitual, D23 Originals, Street Edition, Limited Drop) para
  agrupar prendas; contador visual en Limited Drop; aviso "¡Solo quedan N
  unidades!" cuando el stock es bajo (RF-14).

**Fuera del alcance (este Sprint)**

- Carrito de compras.
- Pagos en línea.
- Pedidos e historial de compras.
- Envíos y cálculo de costos de envío.
- Registro público de clientes y cuentas de cliente.
- Fotos subidas desde la tienda, descuentos, reseñas, varias monedas.

## 5. Datos que maneja el sistema

| Entidad | Datos | Reglas |
|---|---|---|
| **Usuario** | nombre, correo, contraseña, rol | El correo es único. El rol es `admin` o `cliente`. La contraseña nunca se guarda tal cual. |
| **Producto** | nombre, descripción, categoría, colección, precio, tallas, stock, imagen, creado por | Los datos inválidos se rechazan (RF-13). "Creado por" apunta al Usuario administrador que lo dio de alta. La colección es catálogo habitual (por defecto), Originals, Street Edition o Limited Drop. |

**Relación:** un Usuario administrador crea muchos Productos; cada Producto
tiene exactamente un Usuario que lo creó.

## 6. Historias de usuario

| ID | Historia | Requisitos | Puntos |
|---|---|---|---|
| H1 | Como **administrador** quiero iniciar sesión y recibir un token para entrar a las funciones privadas. | RF-01, RF-02, RF-03, RF-04 | 5 |
| H2 | Como **administrador** quiero que las rutas privadas estén protegidas para que nadie sin token pueda usarlas. | RF-05 | 3 |
| H3 | Como **administrador** quiero cerrar sesión para que nadie use mi cuenta en ese equipo. | RF-06 | 1 |
| H4 | Como **visitante** quiero ver el catálogo y el detalle de cada producto para conocer la ropa disponible. | RF-07, RF-08 | 3 |
| H5 | Como **administrador** quiero crear productos para publicarlos en la tienda. | RF-09, RF-13 | 3 |
| H6 | Como **administrador** quiero editar y eliminar productos para mantener el catálogo actualizado. | RF-10, RF-11, RF-12 | 3 |
| H7 | Como **equipo** queremos documentar el proyecto con SDD (spec, plan, tasks) para que el desarrollo sea trazable. | Todos | 5 |

**Total:** 23 puntos (Planning Poker, escala Fibonacci).

## 7. Requisitos funcionales y criterios de aceptación

### Autenticación (H1, H2, H3)

**RF-01 — Iniciar sesión.** El administrador inicia sesión con su correo y
contraseña.
- **Dado** un administrador registrado, **cuando** ingresa su correo y
  contraseña correctos, **entonces** el sistema le da acceso y le entrega un
  token junto con su nombre y rol.
- **Dado** que falta el correo o la contraseña, **cuando** intenta iniciar
  sesión, **entonces** el sistema indica qué dato falta y no lo deja entrar.

**RF-02 — Token con caducidad.** Al iniciar sesión, el sistema entrega un
token de acceso firmado que caduca 1 hora después de emitirse.
- **Dado** un inicio de sesión correcto, **cuando** el sistema genera el
  token, **entonces** el token identifica al usuario y su rol, no contiene la
  contraseña y deja de ser válido a la hora.

**RF-03 — Datos incorrectos.** Si el correo o la contraseña son incorrectos,
el sistema muestra un error y no entrega token.
- **Dado** un correo inexistente o una contraseña equivocada, **cuando** se
  intenta iniciar sesión, **entonces** el sistema responde "Credenciales
  inválidas", sin decir cuál de los dos datos falló, y no entrega token.

**RF-04 — Contraseñas protegidas.** Las contraseñas se guardan cifradas.
- **Dado** cualquier usuario guardado, **cuando** se revisa su registro,
  **entonces** solo existe la versión cifrada de su contraseña, nunca el texto
  original.

**RF-05 — Rutas protegidas.** Las operaciones privadas rechazan peticiones sin
token, con token inválido o con token caducado.
- **Dado** una petición a una operación privada **sin token**, **entonces**
  el sistema la rechaza como "no autenticado".
- **Dado** un token **alterado o falso**, **entonces** el sistema la rechaza
  como "no autenticado".
- **Dado** un token **caducado**, **entonces** el sistema la rechaza con el
  mensaje "Token expirado".
- El sistema comprueba la firma y la caducidad del token; no basta con leer
  su contenido.

**RF-06 — Cerrar sesión.** El administrador cierra sesión.
- **Dado** un administrador con sesión iniciada, **cuando** pulsa "Cerrar
  sesión", **entonces** el token se borra del navegador y vuelve a la
  pantalla de inicio de sesión.
- **Dado** que la sesión caducó mientras usaba la tienda, **cuando** realiza
  una acción privada, **entonces** el sistema cierra la sesión y lo lleva al
  inicio de sesión con el aviso "Tu sesión expiró".

### Catálogo (H4)

**RF-07 — Lista de productos.** Un visitante ve la lista de productos.
- **Dado** que hay productos guardados, **cuando** un visitante abre el
  catálogo, **entonces** ve cada producto con su nombre, categoría y precio,
  del más reciente al más antiguo, sin iniciar sesión.
- **Dado** que no hay productos, **entonces** ve el mensaje "Aún no hay
  productos".

**RF-08 — Detalle de producto.** Un visitante ve el detalle de un producto:
nombre, categoría, precio, tallas y stock.
- **Dado** un producto existente, **cuando** el visitante lo abre,
  **entonces** ve su nombre, descripción, categoría, precio, tallas y stock.
- **Dado** que el stock es 0, **entonces** el producto se muestra como
  "Agotado".
- **Dado** un producto que no existe, **entonces** ve "Producto no
  encontrado".

### Gestión de productos (H5, H6)

**RF-09 — Crear producto.** El administrador crea un producto.
- **Dado** un administrador con sesión iniciada, **cuando** llena el
  formulario con datos válidos y guarda, **entonces** el producto queda
  registrado, con él como creador, y aparece en el catálogo.

**RF-10 — Editar producto.** El administrador edita un producto.
- **Dado** un producto existente, **cuando** el administrador cambia sus
  datos con valores válidos y guarda, **entonces** los cambios se ven en la
  lista y en el detalle.
- **Dado** un producto que ya no existe, **entonces** el sistema responde
  "Producto no encontrado".

**RF-11 — Eliminar producto.** El administrador elimina un producto.
- **Dado** un producto existente, **cuando** el administrador pulsa
  "Eliminar", **entonces** el sistema pide confirmación.
- **Cuando** confirma, **entonces** el producto desaparece del catálogo y ya
  no se guarda. **Cuando** cancela, no cambia nada.

**RF-12 — Solo el administrador modifica.** Solo el administrador puede crear,
editar o eliminar productos.
- **Dado** un usuario con sesión iniciada pero sin rol de administrador,
  **cuando** intenta crear, editar o eliminar, **entonces** el sistema
  responde "Acceso denegado" y no cambia nada.
- **Dado** un visitante sin sesión, **cuando** intenta crear, editar o
  eliminar, **entonces** el sistema lo rechaza como "no autenticado"
  (RF-05).

**RF-13 — Validación de datos del producto.** El sistema valida los datos
antes de guardar.
- **Dado** un formulario con el precio en 0 o negativo, **entonces** el
  sistema no guarda e indica "El precio debe ser mayor que 0".
- **Dado** un campo obligatorio vacío (nombre, categoría, precio, al menos
  una talla, stock), **entonces** no guarda e indica qué campo falta.
- **Dado** un stock negativo o con decimales, o una categoría o talla fuera
  de la lista permitida, **entonces** no guarda e indica el campo con error.

### Mejoras visuales (diseño aprobado)

**RF-14 — Colecciones (visual).** Las prendas se agrupan en colecciones.
- **Dado** que un producto pertenece a una colección, **cuando** un visitante
  abre esa colección, **entonces** ve solo las prendas de esa colección.
- El contador de Limited Drop y el aviso de pocas unidades son solo
  visuales: no impiden comprar ni cambian datos.

## 8. Requisitos no funcionales

- **RNF-01 Seguridad:** las contraseñas se guardan cifradas; las claves y
  credenciales del sistema no se suben al repositorio (se entrega un archivo
  de ejemplo sin valores reales).
- **RNF-02 Errores:** los mensajes de error son claros para el usuario y no
  muestran detalles internos del sistema.
- **RNF-03 Usabilidad:** textos en español; las pantallas se pueden usar en
  el celular.
- **RNF-04 Trazabilidad:** cada requisito se relaciona con una historia en
  Jira, una tarea en `tasks.md`, un commit o Pull Request y una prueba.

## 9. Restricciones

Impuestas por la guía del profesor:

- Backend en Node.js con Express y base de datos MongoDB, con exactamente dos
  modelos de datos reales y relacionados (Usuario y Producto).
- Frontend en React creado con Vite.
- Autenticación con token JWT firmado y verificado en el servidor.
- Un solo Sprint de 15 días; documentación SDD versionada en GitHub.

Los detalles técnicos (endpoints, estructura de carpetas, librerías) van en
`plan.md`, no en este documento.

## 10. Casos límite

| Caso | Comportamiento esperado | RF |
|---|---|---|
| Token caducado a mitad de una edición | Se rechaza la acción, se cierra la sesión y se avisa "Tu sesión expiró". | RF-05, RF-06 |
| Token modificado a mano | Se rechaza como no autenticado. | RF-05 |
| Correo con mayúsculas o espacios ("Admin@D23.mx ") | Se trata igual que "admin@d23.mx". | RF-01 |
| Abrir o editar un producto que otro administrador acaba de eliminar | "Producto no encontrado". | RF-08, RF-10 |
| Producto con stock 0 | Se sigue mostrando, con la etiqueta "Agotado". | RF-08 |
| Usuario autenticado sin rol de administrador | "Acceso denegado". | RF-12 |
| Precio "0", "-50" o "abc" | No se guarda; se indica el error de precio. | RF-13 |
| Doble clic en "Guardar" | Se crea un solo producto. | RF-09 |

## 11. Criterios de finalización del Sprint

- Cada RF tiene al menos una prueba que demuestra su cumplimiento.
- Cada historia cumple la **Definition of Done**: cumple sus RF y criterios
  de aceptación, se desarrolló en la rama personal de su responsable (o en una rama `fix/SCRUM-#`), tiene un Pull
  Request revisado por otro integrante y unido a `develop`, fue probada y su
  ticket está en Done en Jira.
- La demo del 10 de diciembre muestra: inicio de sesión correcto e
  incorrecto, rechazo sin token o con token inválido, crear, editar y
  eliminar un producto, y el catálogo visto por un visitante.

## 12. Preguntas para clarificar (fase 4)

Las respuestas se propusieron el 1 dic 2026 a partir de la reunión del
28 nov. **Están pendientes de aprobación de Areli** (Product Owner, tarea SCRUM-43 en
Jira). Cuando las apruebe, el estado cambia a "Resuelta" con la fecha, y
cualquier cambio se refleja en los RF afectados.

| # | Pregunta | Respuesta propuesta | RF afectado | Estado |
|---|---|---|---|---|
| C-01 | ¿Cómo se crean los administradores? | Con un script de datos iniciales (seed). No hay registro público. | RF-01, §4 | Propuesta · pendiente de aprobación |
| C-02 | ¿Habrá usuarios con rol `cliente` en este Sprint? | El rol existe en los datos solo para probar RF-12. No hay pantallas para clientes. | RF-12 | Propuesta · pendiente de aprobación |
| C-03 | ¿Qué categorías y tallas se usan? | Sí: Playeras, Sudaderas, Pantalones, Gorras, Accesorios; tallas XS, S, M, L, XL, XXL, Única. | RF-09, RF-13 | Propuesta · pendiente de aprobación |
| C-04 | ¿Moneda y país? | Pesos mexicanos (MXN), México. | RF-09 | Propuesta · pendiente de aprobación |
| C-05 | ¿El producto lleva foto? | Opcional, como enlace (URL) a una imagen. No se suben archivos. | §5 Producto | Propuesta · pendiente de aprobación |
| C-06 | ¿Eliminar borra o solo oculta? | Borra el producto de la base de datos, después de pedir confirmación. | RF-11 | Propuesta · pendiente de aprobación |
| C-07 | ¿Hace falta búsqueda, filtros o paginación? | No en este Sprint. La lista muestra todo, del más reciente al más antiguo. | RF-07 | Propuesta · pendiente de aprobación |
| C-08 | ¿La sesión dura 1 hora? | Sí. El token caduca a la hora, no se renueva solo; después hay que volver a iniciar sesión. | RF-02, RF-05 | Propuesta · pendiente de aprobación |

## 13. Historial de cambios

| Versión | Fecha | Cambio |
|---|---|---|
| v0.1 | 25 nov 2026 | Primer borrador (tienda completa con carrito y pagos). |
| v0.2 | 27 nov 2026 | Recorte al alcance de la guía: login JWT + CRUD de productos, dos modelos. |
| v0.3 | 1 dic 2026 | Se agregan C-06 a C-08 y respuestas propuestas a C-01..C-08; equipo y Jira actualizados. Se simplifica la spec y se renumeran las secciones. |
| v0.4 | 10 dic 2026 | Se agregan las mejoras visuales (§4, §5, RF-14) tras el QA; el aprobador de C-01..C-08 pasa a Areli. |
| v0.4.1 | 10 dic 2026 | §11: la Definition of Done usa la rama personal de cada integrante (o `fix/SCRUM-#`) → `develop` → `main`, el flujo que usó el equipo. Sin cambios en los RF. |
