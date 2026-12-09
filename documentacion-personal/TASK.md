# Tareas personales — Distrito 23 (D23)

## 1. Información general

- Proyecto: Distrito 23 — Tienda de ropa urbana.
- Responsable: Jesús Alberto Rosario Cortés.
- Rol: Desarrollador.
- Metodología: Scrum y SDD.
- Sprint: Sprint 0.
- Periodo: 26 de noviembre al 10 de diciembre de 2026.
- Versión del documento personal: 2.0.
- Última actualización: 9 de diciembre de 2026.

## 2. Objetivo

Organizar, desarrollar y verificar las actividades
asignadas en las historias SCRUM-19, SCRUM-20,
SCRUM-21 y SCRUM-22.

Cada actividad deberá relacionarse con los requisitos
oficiales, las tareas de Jira, las contribuciones
en GitHub y las evidencias de funcionamiento.


## 3. Preparación de la documentación personal

- [x] Revisar los documentos oficiales del proyecto.
- [x] Identificar las responsabilidades individuales.
- [x] Identificar las actividades compartidas.
- [x] Revisar las referencias visuales de Google Stitch.
- [x] Elaborar y guardar spec.md personal.
- [x] Elaborar y guardar plan.md personal.
- [x] Elaborar y guardar tasks.md personal.
- [ ] Verificar la consistencia de los tres documentos.

## 4. Preparación del entorno de desarrollo

### Herramientas disponibles

| Herramienta | Versión o estado |
|---|---|
| Node.js | v24.20.0 |
| npm | 11.19.0 |
| Git | 2.55.0.windows.5 |
| Visual Studio Code | Instalado |
| Vite | 8.4.0 |
| React Router DOM | Instalado |
| Postman | Disponible |

### Repositorio

Repositorio oficial:

https://github.com/gutzessp-afk/D23

Carpeta local de trabajo:

C:\Users\jesus\OneDrive\Escritorio\D23

### Actividades de preparación

- [x] Abrir el repositorio local en Visual Studio Code.
- [x] Verificar la ubicación de la terminal.
- [x] Revisar el estado actual del repositorio.
- [x] Revisar las ramas locales y remotas.
- [ ] Verificar el estado del Pull Request existente.
- [x] Revisar los cambios realizados por el equipo.
- [x] Confirmar la reutilización del código compatible.
- [ ] Coordinar las actividades compartidas con Gutz.
- [ ] Revisar las aclaraciones pendientes que afecten el desarrollo.

## 5. Resumen de historias asignadas

| Historia | Descripción | Entrega |
|---|---|---|
| SCRUM-19 | Consultar catálogo y detalle | 05/12/2026 |
| SCRUM-20 | Agregar prendas | 07/12/2026 |
| SCRUM-21 | Editar y eliminar prendas | 08/12/2026 |
| SCRUM-22 | Documentación SDD | 09/12/2026 |

## 6. H4 — SCRUM-19: Consultar catálogo y detalle

Requisitos relacionados:

- RF-07.
- RF-08.

Fecha de entrega: 5 de diciembre de 2026.

### 6.1. SCRUM-31 — Esqueleto del frontend

**Avance al 9 de diciembre:** Commit 03f2430 publicado. Ejecución, lint y build correctos. PR #1 inicial; revisión actual pendiente.

Responsables: Jesús con Gutz.

Rama de trabajo: jesus-alberto.

Objetivo:

Preparar la estructura del frontend con React,
Vite, React Router y services/api.js.

#### Base técnica disponible

- [x] Proyecto inicial de React y Vite.
- [x] Instalación de dependencias iniciales.
- [x] Instalación de React Router DOM.
- [x] Estructura inicial de carpetas.
- [x] Páginas provisionales.
- [x] Servicio inicial api.js.
- [x] Configuración inicial de variables de entorno.
- [x] Archivo .env.example.
- [x] Exclusión de archivos .env mediante .gitignore.
- [x] Commit inicial en GitHub.
- [x] Creación del Pull Request inicial.

Estos elementos constituyen una base reutilizable.
Su compatibilidad con el nuevo plan deberá verificarse.

#### Adaptación al plan oficial

- [x] Revisar el código existente.
- [x] Confirmar la rama de trabajo.
- [x] Revisar la estructura oficial del frontend.
- [ ] Adaptar los nombres de archivos al inglés.
- [x] Configurar Catalogo.jsx (nombre utilizado en mi rama).
- [x] Configurar DetalleProducto.jsx para la demo, sin sustituir el trabajo de Carisa.
- [ ] Revisar Login.jsx con Gutz.
- [ ] Preparar las rutas administrativas acordadas.
- [x] Configurar la ruta principal /.
- [x] Configurar /producto/:id.
- [x] Configurar /login.
- [x] Configurar /admin/productos/nuevo.
- [ ] Configurar /admin/productos/:id/editar.
- [ ] Revisar la integración de ProtectedRoute con Gutz.
- [x] Actualizar services/api.js.
- [x] Configurar la dirección de la API en el puerto 4000.
- [ ] Revisar el envío del token JWT.
- [ ] Coordinar el manejo de errores HTTP 401.
- [x] Revisar .env.example.
- [x] Verificar que no se suban credenciales.

#### Pruebas

- [x] Ejecutar npm run dev.
- [x] Comprobar la página de inicio.
- [x] Comprobar las rutas públicas.
- [ ] Comprobar las rutas administrativas según su acceso.
- [ ] Revisar la consola del navegador.
- [x] Comprobar el servicio de comunicación.
- [x] Ejecutar npm run build.
- [x] Ejecutar npm run lint.
- [ ] Registrar evidencias actualizadas.

#### Integración

- [x] Revisar los archivos modificados.
- [x] Realizar el commit correspondiente.
- [x] Subir los cambios a GitHub.
- [ ] Actualizar o crear el Pull Request correspondiente.
- [ ] Solicitar revisión de otro integrante.
- [ ] Verificar la integración con develop.
- [ ] Registrar las evidencias en Jira.
- [ ] Marcar SCRUM-31 como Finalizado cuando cumpla la DoD.

#### Hecho cuando

npm run dev muestra la página de inicio y las rutas
responden conforme a la estructura oficial.

### 6.2. SCRUM-32 — Modelo Product

**Avance al 9 de diciembre:** Commit 80af043 publicado. 12/12 validaciones aisladas correctas; no se comprobó persistencia ni relación real con User en Atlas.

Responsables: Jesús con Gutz.

Rama de trabajo: jesus-alberto.

Requisitos relacionados: RF-07, RF-08 y RF-13.

Reglas relacionadas: RN-01 a RN-05.

#### Actividades

- [ ] Coordinar la estructura del backend con Gutz.
- [ ] Verificar la disponibilidad del modelo User.
- [ ] Confirmar las aclaraciones sobre categorías y tallas.
- [x] Crear el archivo Product.js.
- [x] Importar Mongoose.
- [x] Definir el esquema Product.
- [x] Definir el campo name.
- [x] Definir el campo description.
- [x] Definir el campo category.
- [x] Definir el campo price.
- [x] Definir el campo sizes.
- [x] Definir el campo stock.
- [x] Definir imageUrl conforme a C-05.
- [x] Definir createdBy como referencia a User.
- [x] Activar timestamps.
- [x] Exportar el modelo Product.

#### Validaciones

- [x] Validar nombre obligatorio.
- [x] Validar longitud de 2 a 80 caracteres.
- [x] Validar categorías permitidas.
- [x] Validar precio mayor que cero.
- [x] Validar máximo de dos decimales.
- [x] Validar al menos una talla.
- [x] Validar tallas permitidas.
- [x] Validar stock entero y no negativo.
- [x] Validar la referencia obligatoria createdBy.

#### Pruebas e integración

- [ ] Comprobar el registro de un producto válido.
- [ ] Comprobar el rechazo de nombres inválidos.
- [ ] Comprobar el rechazo de precios inválidos.
- [ ] Comprobar el rechazo de stock negativo.
- [ ] Comprobar el rechazo de categorías inválidas.
- [ ] Comprobar el rechazo de tallas inválidas.
- [ ] Comprobar la relación con User.
- [ ] Adjuntar evidencias en Jira (publicación no confirmada).
- [x] Realizar el commit correspondiente.
- [ ] Crear el Pull Request.
- [ ] Solicitar revisión e integración.
- [ ] Actualizar Jira conforme a la DoD.

#### Hecho cuando

No se puede guardar un producto con datos inválidos
y el modelo mantiene la relación con User.

### 6.3. SCRUM-33 — Servicios públicos de productos

**Avance al 9 de diciembre:** Commit a2aae8b publicado. 8/8 pruebas simuladas correctas: lista, vacío, orden, detalle, inexistente, ID inválido, error 500 y acceso público. Integración real pendiente.

Responsables: Jesús con Gutz.

Rama de trabajo: jesus-alberto.

Requisitos: RF-07 y RF-08.

#### Actividades

- [x] Verificar la disponibilidad del modelo Product.
- [x] Crear o integrar productController.js.
- [x] Implementar la consulta de todos los productos.
- [x] Ordenar los productos por createdAt descendente.
- [x] Implementar la consulta por identificador.
- [x] Procesar productos inexistentes.
- [x] Procesar identificadores inválidos sin errores internos.
- [x] Crear o integrar product.routes.js.
- [x] Configurar GET /api/products.
- [x] Configurar GET /api/products/:id.
- [ ] Integrar las rutas con Express.
- [x] Mantener ambas consultas públicas.
- [x] Respetar el formato oficial de errores.

#### Pruebas

- [ ] Consultar todos los productos mediante Postman.
- [ ] Comprobar HTTP 200.
- [ ] Comprobar el orden de los productos.
- [ ] Comprobar una lista vacía.
- [ ] Consultar un producto existente.
- [ ] Consultar un producto inexistente.
- [ ] Comprobar HTTP 404.
- [ ] Verificar consultas sin autenticación.
- [ ] Adjuntar evidencias en Jira (publicación no confirmada).

#### Integración

- [x] Realizar el commit correspondiente.
- [ ] Crear el Pull Request.
- [ ] Solicitar revisión e integración.
- [ ] Actualizar Jira conforme a la DoD.

#### Hecho cuando

Los servicios devuelven la lista y el detalle
de los productos y responden con HTTP 404
cuando el producto solicitado no existe.

### 6.4. SCRUM-34 — Pantalla del catálogo

**Avance al 9 de diciembre:** Commit 13b90ad publicado. Catálogo comprobado con demo, incluido vacío y navegación; prueba móvil inicial realizada, revisión integral pendiente.

Responsable: Jesús.

Rama de trabajo: jesus-alberto.

Requisito: RF-07.

#### Diseño visual

- [x] Revisar la referencia de Google Stitch.
- [x] Mantener el estilo urbano de Distrito 23.
- [x] Aplicar fondos negros y grises oscuros.
- [x] Aplicar azul cian como color de énfasis.
- [x] Utilizar la identidad visual del proyecto.
- [ ] Coordinar el encabezado y la navegación.
- [x] Diseñar la distribución de tarjetas.
- [ ] Coordinar el pie de página.
- [ ] Aplicar el enfoque mobile first.

#### Desarrollo

- [x] Desarrollar Catalogo.jsx (nombre utilizado en mi rama).
- [x] Crear o integrar ProductCard.jsx.
- [x] Consumir GET /api/products mediante api.js.
- [x] Administrar el estado de los productos.
- [x] Mostrar el nombre de cada prenda.
- [x] Mostrar la categoría.
- [x] Mostrar el precio en MXN.
- [ ] Mostrar imágenes conforme a C-05.
- [x] Mantener el orden recibido del backend.
- [x] Permitir navegar al detalle de una prenda.
- [x] Mostrar "Aún no hay productos" si la lista está vacía.
- [x] Mostrar mensajes claros cuando falle la consulta.
- [x] Adaptar el catálogo a dispositivos móviles.
- [x] Adaptar el catálogo a pantallas de escritorio.

No se implementarán carrito, pagos ni funcionalidades
que estén fuera del alcance oficial.

Los filtros, búsqueda y paginación estarán sujetos
a la resolución de C-07.

#### Pruebas

- [ ] Comprobar el catálogo con productos reales.
- [x] Comprobar el catálogo vacío.
- [x] Verificar nombre, categoría y precio.
- [ ] Verificar el orden de los productos.
- [x] Verificar el acceso sin iniciar sesión.
- [x] Comprobar la navegación al detalle.
- [ ] Verificar el diseño en dispositivos móviles.
- [x] Verificar el diseño en escritorio.
- [ ] Registrar capturas y resultados.

#### Integración

- [x] Realizar el commit correspondiente.
- [ ] Crear el Pull Request.
- [ ] Solicitar revisión e integración.
- [ ] Actualizar Jira conforme a la DoD.

#### Hecho cuando

El visitante puede consultar las prendas disponibles
o visualizar el mensaje "Aún no hay productos".

### 6.5. Actividades relacionadas de otros integrantes

| Tarea | Actividad | Responsable |
|---|---|---|
| SCRUM-35 | Pantalla de detalle | Carisa |
| SCRUM-36 | Pruebas de catálogo y detalle | Areli |

### 6.6. Revisión de SCRUM-19

- [ ] Verificar la finalización de SCRUM-31.
- [ ] Verificar la finalización de SCRUM-32.
- [ ] Verificar la finalización de SCRUM-33.
- [ ] Verificar la finalización de SCRUM-34.
- [ ] Coordinar la integración con SCRUM-35.
- [ ] Revisar los resultados de SCRUM-36.
- [ ] Verificar RF-07.
- [ ] Verificar RF-08.
- [ ] Comprobar los criterios de aceptación.
- [ ] Revisar las evidencias.
- [ ] Solicitar la revisión de la historia.
- [ ] Finalizar SCRUM-19 conforme a la DoD.

## 7. H5 — SCRUM-20: Agregar prendas

Requisitos: RF-09 y RF-13.

Fecha de entrega: 7 de diciembre de 2026.

### 7.1. SCRUM-38 — Formulario para agregar prendas

**Avance al 9 de diciembre:** Commit a500d8e publicado. Registro válido y errores de formulario comprobados con demo; doble clic y JWT real pendientes.

Responsable: Jesús.

Rama de trabajo: jesus-alberto.

Dependencia: SCRUM-37, a cargo de Gutz.

#### Actividades

- [ ] Revisar el servicio POST /api/products.
- [ ] Coordinar el diseño administrativo.
- [x] Crear ProductForm.jsx.
- [x] Crear Admin/ProductNew.jsx.
- [x] Configurar el campo nombre.
- [x] Configurar el campo descripción.
- [x] Configurar el campo categoría.
- [x] Configurar el campo precio.
- [x] Configurar la selección de tallas.
- [x] Configurar el campo stock.
- [x] Configurar la imagen conforme a C-05.
- [x] Implementar validaciones visuales.
- [x] Mostrar errores junto a los campos.
- [x] Consumir el servicio de creación mediante api.js.
- [ ] Enviar el token de autenticación.
- [x] Evitar envíos duplicados.
- [x] Mostrar el resultado de la operación.
- [ ] Verificar la protección de la ruta.

#### Pruebas

- [ ] Crear un producto válido.
- [ ] Comprobar que aparece en el catálogo.
- [x] Comprobar el rechazo de campos vacíos.
- [x] Comprobar el rechazo de precio inválido.
- [x] Comprobar el rechazo de stock inválido.
- [ ] Comprobar los errores de categoría y talla.
- [ ] Comprobar el comportamiento sin autenticación.
- [ ] Comprobar el doble clic en Guardar.
- [ ] Adjuntar evidencias en Jira (publicación no confirmada).

#### Integración

- [x] Realizar el commit correspondiente.
- [ ] Crear el Pull Request.
- [ ] Solicitar revisión e integración.
- [ ] Actualizar Jira conforme a la DoD.

#### Hecho cuando

El formulario permite crear una prenda y muestra
los errores correspondientes junto a los campos.

### 7.2. Actividades relacionadas

| Tarea | Actividad | Responsable |
|---|---|---|
| SCRUM-37 | Servicio protegido de creación | Gutz |
| SCRUM-39 | Pruebas de creación | Areli |

### 7.3. Revisión de SCRUM-20

- [ ] Verificar la integración con SCRUM-37.
- [ ] Verificar la finalización de SCRUM-38.
- [ ] Revisar los resultados de SCRUM-39.
- [ ] Verificar RF-09 y RF-13.
- [ ] Revisar los criterios de aceptación.
- [ ] Solicitar la revisión de la historia.
- [ ] Finalizar SCRUM-20 conforme a la DoD.

## 8. H6 — SCRUM-21: Cambiar y borrar prendas

Requisitos: RF-10, RF-11 y RF-12.

Fecha de entrega: 8 de diciembre de 2026.

### 8.1. SCRUM-40 — Servicios de edición y eliminación

**Avance al 9 de diciembre:** Commits f4cb43c y 29bc45d publicados. 8/8 pruebas simuladas de controladores y 8/8 de permisos HTTP. Sin middleware configurado, PUT y DELETE devuelven 503. JWT y MongoDB reales pendientes.

Responsables: Jesús con Gutz.

Rama de trabajo: jesus-alberto.

#### Actividades

- [x] Revisar el modelo Product.
- [x] Revisar productController.js.
- [x] Implementar la actualización de productos.
- [x] Implementar las validaciones de actualización.
- [x] Implementar la eliminación conforme a C-06.
- [x] Procesar productos inexistentes.
- [x] Configurar PUT /api/products/:id.
- [x] Configurar DELETE /api/products/:id.
- [ ] Integrar verifyToken.
- [ ] Integrar requireAdmin.
- [x] Respetar el formato oficial de errores.

#### Pruebas

- [ ] Actualizar un producto existente.
- [ ] Comprobar HTTP 200.
- [ ] Comprobar el rechazo de datos inválidos.
- [ ] Comprobar HTTP 400.
- [ ] Eliminar un producto existente.
- [ ] Consultar un producto inexistente.
- [ ] Comprobar HTTP 404.
- [ ] Probar solicitudes sin token.
- [ ] Comprobar HTTP 401.
- [ ] Probar solicitudes sin rol administrador.
- [ ] Comprobar HTTP 403.
- [ ] Adjuntar evidencias en Jira (publicación no confirmada).

#### Integración

- [x] Realizar el commit correspondiente.
- [ ] Crear el Pull Request.
- [ ] Solicitar revisión e integración.
- [ ] Actualizar Jira conforme a la DoD.

#### Hecho cuando

El administrador puede editar y eliminar productos,
un producto inexistente devuelve HTTP 404 y un
usuario sin permisos recibe HTTP 403.

### 8.2. SCRUM-41 — Pantalla de edición y eliminación

**Avance al 9 de diciembre:** Pendiente de coordinación con Carisa. ProductForm está disponible para reutilización; no se atribuye la implementación de su pantalla.

Responsable principal: Carisa.

Colaboración: Jesús.

Rama de trabajo: jesus-alberto; integración coordinada con Carisa.

#### Actividades compartidas

- [ ] Coordinar la distribución de responsabilidades.
- [ ] Reutilizar ProductForm.jsx.
- [ ] Colaborar en ProductEdit.jsx.
- [ ] Cargar los datos del producto existente.
- [ ] Integrar el servicio PUT.
- [ ] Integrar el servicio DELETE.
- [ ] Mostrar los errores de validación.
- [ ] Solicitar confirmación antes de eliminar.
- [ ] Permitir cancelar la eliminación.
- [ ] Verificar los cambios en el catálogo.
- [ ] Comprobar la protección de la ruta.
- [ ] Registrar las contribuciones individuales.
- [ ] Registrar las pruebas correspondientes.
- [ ] Coordinar el Pull Request.
- [ ] Verificar revisión e integración.
- [ ] Actualizar Jira conforme a la DoD.

#### Hecho cuando

Los cambios realizados se reflejan en el catálogo
y la eliminación solicita confirmación.

### 8.3. Actividades relacionadas

| Tarea | Actividad | Responsable |
|---|---|---|
| SCRUM-42 | Pruebas de edición, eliminación y permisos | Areli |

### 8.4. Revisión de SCRUM-21

- [ ] Verificar la finalización de SCRUM-40.
- [ ] Coordinar la finalización de SCRUM-41.
- [ ] Revisar los resultados de SCRUM-42.
- [ ] Verificar RF-10, RF-11 y RF-12.
- [ ] Comprobar los criterios de aceptación.
- [ ] Solicitar la revisión de la historia.
- [ ] Finalizar SCRUM-21 conforme a la DoD.

## 9. H7 — SCRUM-22: Documentar con SDD

Requisito: RNF-04.

Fecha de entrega: 9 de diciembre de 2026.

### 9.1. SCRUM-46 — Documentación y trazabilidad

**Avance al 9 de diciembre:** Trazabilidad personal actualizada en este documento. Asignación vigente, actualización oficial, revisión y cierre en Jira pendientes de confirmar.

Responsable: Jesús.

Rama de trabajo: jesus-alberto.

#### Actividades

- [x] Revisar el tasks.md oficial del proyecto.
- [ ] Verificar los identificadores de Jira.
- [x] Relacionar las historias con sus subtareas.
- [x] Relacionar las tareas con los RF correspondientes.
- [x] Relacionar las tareas con los RNF correspondientes.
- [ ] Verificar los responsables.
- [ ] Verificar las fechas de entrega.
- [x] Verificar los criterios "Hecho cuando".
- [x] Relacionar las contribuciones con commits o PR.
- [x] Relacionar las pruebas con los requisitos.
- [ ] Actualizar el tasks.md oficial cuando corresponda.
- [ ] Verificar la consistencia con spec.md y plan.md.
- [ ] Realizar el commit correspondiente.
- [ ] Crear el Pull Request.
- [ ] Solicitar revisión e integración.
- [ ] Actualizar Jira conforme a la DoD.

#### Hecho cuando

Cada tarea SCRUM tiene su requisito relacionado
y su criterio de finalización correspondiente.

### 9.2. Actividades relacionadas

| Tarea | Actividad | Responsable |
|---|---|---|
| SCRUM-43 | Aprobar aclaraciones C-01 a C-08 | Carisa |
| SCRUM-44 | Revisar constitution.md y AGENTS.md | Carisa |
| SCRUM-45 | Plan técnico oficial | Gutz |
| SCRUM-47 | README e instrucciones | Areli |
| SCRUM-48 | Revisión de Pull Requests | Gutz |

## 10. Matriz personal de trazabilidad

| Historia | Tarea | Requisito relacionado |
|---|---|---|
| SCRUM-19 | SCRUM-31 | Soporte para RF-07 y RF-08 |
| SCRUM-19 | SCRUM-32 | RF-07, RF-08 y validaciones RF-13 |
| SCRUM-19 | SCRUM-33 | RF-07 y RF-08 |
| SCRUM-19 | SCRUM-34 | RF-07 |
| SCRUM-20 | SCRUM-38 | RF-09 y RF-13 |
| SCRUM-21 | SCRUM-40 | RF-10, RF-11, RF-12 y validaciones RF-13 |
| SCRUM-21 | SCRUM-41 | RF-10 y RF-11 |
| SCRUM-22 | SCRUM-46 | RNF-04 |

Esta matriz identifica la relación de las
actividades personales con los requisitos.

La trazabilidad oficial deberá mantenerse
conforme a los acuerdos del equipo.

## 11. Registro de pruebas

| ID personal | Tarea | Prueba | Resultado esperado | Estado |
|---|---|---|---|---|
| P-01 | SCRUM-31 | Ejecutar frontend | Inicio y rutas disponibles | Correcta local |
| P-02 | SCRUM-31 | Compilar frontend | Compilación correcta | Correcta local |
| P-03 | SCRUM-32 | Producto válido | Registro correcto | Validación aislada correcta; persistencia pendiente |
| P-04 | SCRUM-32 | Producto inválido | Registro rechazado | Validación aislada correcta |
| P-05 | SCRUM-33 | Lista de productos | HTTP 200 | Correcta simulada |
| P-06 | SCRUM-33 | Detalle existente | HTTP 200 | Correcta simulada |
| P-07 | SCRUM-33 | Producto inexistente | HTTP 404 | Correcta simulada |
| P-08 | SCRUM-34 | Catálogo con prendas | Lista ordenada | Correcta demo |
| P-09 | SCRUM-34 | Catálogo vacío | Aún no hay productos | Correcta demo |
| P-10 | SCRUM-34 | Diseño responsivo | Interfaz adaptable | Prueba móvil inicial; revisión completa pendiente |
| P-11 | SCRUM-38 | Crear prenda | Producto registrado | Correcta demo |
| P-12 | SCRUM-38 | Datos inválidos | Errores visibles | Correcta demo |
| P-13 | SCRUM-38 | Doble clic | Un solo registro | Pendiente |
| P-14 | SCRUM-40 | Editar producto | HTTP 200 | Correcta simulada |
| P-15 | SCRUM-40 | Eliminar producto | HTTP 200 | Correcta simulada |
| P-16 | SCRUM-40 | Sin autenticación | HTTP 401 | Correcta con middleware simulado |
| P-17 | SCRUM-40 | Sin permisos | HTTP 403 | Correcta con middleware simulado |
| P-18 | SCRUM-41 | Confirmar eliminación | Producto eliminado | Pendiente |
| P-19 | SCRUM-41 | Cancelar eliminación | Producto conservado | Pendiente |
| P-20 | SCRUM-46 | Revisar trazabilidad | Tareas relacionadas | Documentada aquí; revisión pendiente |

Los identificadores P-01 a P-20 corresponden
al seguimiento personal de pruebas.

No sustituyen las tareas oficiales de pruebas
asignadas a Areli.

## 12. Registro de contribuciones en GitHub

| Tarea | Rama | Commit o PR | Estado |
|---|---|---|---|
| SCRUM-31 | jesus-alberto | 03f2430 / PR #1 inicial | Publicado; revisión e integración pendientes |
| SCRUM-32 | jesus-alberto | 80af043 | Publicado; revisión e integración pendientes |
| SCRUM-33 | jesus-alberto | a2aae8b | Publicado; revisión e integración pendientes |
| SCRUM-34 | jesus-alberto | 13b90ad | Publicado; revisión e integración pendientes |
| SCRUM-38 | jesus-alberto | a500d8e | Publicado; revisión e integración pendientes |
| SCRUM-40 | jesus-alberto | f4cb43c, 29bc45d | Publicado; revisión e integración pendientes |
| SCRUM-41 | jesus-alberto | Pendiente | Pendiente |
| SCRUM-46 | jesus-alberto | Pendiente de publicación | Pendiente |

### Contribución inicial disponible

- Commit: 03f2430.
- Pull Request: #1.
- Rama de trabajo: jesus-alberto.
- Destino previsto: develop.
- Enlace: https://github.com/gutzessp-afk/D23/pull/1

El estado actual de revisión e integración
deberá verificarse antes de continuar.

La existencia de esta contribución no implica
la finalización de SCRUM-31.

## 13. Registro de evidencias

| Evidencia | Tarea | Descripción | Estado |
|---|---|---|---|
| E-01 | SCRUM-31 | Ejecución del frontend actualizado | Pendiente |
| E-02 | SCRUM-31 | Funcionamiento de rutas | Pendiente |
| E-03 | SCRUM-31 | Build y lint | Pendiente |
| E-04 | SCRUM-32 | Modelo y validaciones | Pendiente |
| E-05 | SCRUM-33 | Consultas en Postman | Pendiente |
| E-06 | SCRUM-34 | Catálogo en escritorio | Pendiente |
| E-07 | SCRUM-34 | Catálogo en móvil | Pendiente |
| E-08 | SCRUM-34 | Catálogo vacío | Pendiente |
| E-09 | SCRUM-38 | Creación de producto | Pendiente |
| E-10 | SCRUM-38 | Mensajes de validación | Pendiente |
| E-11 | SCRUM-40 | Edición de producto | Pendiente |
| E-12 | SCRUM-40 | Eliminación de producto | Pendiente |
| E-13 | SCRUM-40 | Pruebas de permisos | Pendiente |
| E-14 | SCRUM-41 | Confirmación de eliminación | Pendiente |
| E-15 | SCRUM-46 | Trazabilidad documentada | Pendiente |

Las evidencias deberán actualizarse conforme
se ejecuten las pruebas del nuevo plan.

## 14. Orden de implementación

| Orden | Tarea | Estado actualizado |
|---|---|---|
| 1 | SCRUM-31 | Implementado; integración pendiente |
| 2 | SCRUM-32 | Implementado; integración pendiente |
| 3 | SCRUM-33 | Implementado; integración pendiente |
| 4 | SCRUM-34 | Implementado; integración pendiente |
| 5 | SCRUM-38 | Implementado; integración pendiente |
| 6 | SCRUM-40 | Implementado; integración pendiente |
| 7 | SCRUM-41 | Pendiente de coordinación |
| 8 | SCRUM-46 | Documentación personal en actualización |

La documentación y la trazabilidad se actualizarán
durante todo el proceso de desarrollo.

## 15. Definition of Done

Antes de finalizar una tarea se deberá comprobar:

- [ ] Cumplimiento de los requisitos correspondientes.
- [ ] Cumplimiento de los criterios de aceptación.
- [ ] Funcionamiento correcto en local.
- [ ] Pruebas realizadas.
- [ ] Evidencias registradas.
- [ ] Código disponible en GitHub.
- [ ] Pull Request revisado por otro integrante.
- [ ] Cambios integrados a develop.
- [ ] Trazabilidad actualizada.
- [ ] Estado Finalizado en Jira.

## 16. Revisión final personal

- [ ] Verificar SCRUM-19.
- [ ] Verificar SCRUM-20.
- [ ] Verificar SCRUM-21.
- [ ] Verificar mi contribución a SCRUM-22.
- [ ] Revisar los requisitos funcionales.
- [ ] Revisar los requisitos no funcionales.
- [x] Revisar las pruebas realizadas.
- [x] Revisar las contribuciones en GitHub.
- [ ] Revisar las evidencias en Jira.
- [ ] Actualizar los documentos personales.
- [ ] Preparar la explicación del desarrollo.
- [x] Preparar la demostración de las funcionalidades.

## 17. Consideraciones finales

El desarrollo comenzó con SCRUM-19, específicamente con SCRUM-31. Las dependencias pendientes motivaron la creación de una demo independiente.

Se aprovechará únicamente el código compatible
con los nuevos documentos oficiales.

Las actividades compartidas deberán coordinarse
con los integrantes correspondientes.

Las decisiones C-01 a C-08 deberán respetar
la aprobación del equipo.

Las actividades se marcarán como completadas
únicamente cuando hayan sido verificadas.

Este documento constituye una guía personal
de desarrollo y seguimiento.

No sustituye el tasks.md oficial ni las
responsabilidades establecidas en Jira.

## 18. Actividades adicionales de diseño y demostración

- [x] Desarrollar inicio, catálogo, colecciones y detalle de prendas.
- [x] Incorporar 24 imágenes locales y 24 productos iniciales (12 catálogo y 4 por cada colección exclusiva).
- [x] Incorporar contador visual Limited Drop y panel de inventario.
- [x] Preparar servidor Express independiente con GET general, GET individual y POST.
- [x] Guardar datos de demostración en productos-respaldo.json.
- [x] Preparar README-DEMO.md y archivos package-lock.json.
- [x] Verificar exclusión de node_modules, dist y .env.
- [x] Instalar dependencias desde una copia independiente mediante npm ci.
- [x] Compilar el frontend: 43 módulos procesados.
- [x] Resolver conflicto del puerto 5173 y comprobar la ejecución de la copia.
- [x] Publicar el diseño y demo en la rama jesus-alberto.

Commit: [bd39f0e](https://github.com/gutzessp-afk/D23/commit/bd39f0e). Git confirmó 48 archivos cambiados, 5717 inserciones, 143 eliminaciones y sincronización correcta. La demo utiliza JSON, no MongoDB ni JWT reales. No implementa PUT ni DELETE en su servidor independiente.

## 19. Evidencias adicionales y resultados

| Evidencia | Resultado observado | Archivo o referencia |
|---|---|---|
| E-16 | 24 productos y fotografías incorporados | demo/productos-respaldo.json y frontend/public/products/ |
| E-17 | Instalación independiente: 65 paquetes demo y 149 frontend, sin vulnerabilidades reportadas | Salida de npm ci |
| E-18 | Compilación correcta de 43 módulos | Salida de npm run build |
| E-19 | Servidor demo puerto 4000 y frontend 5173 | Terminal y navegador |
| E-20 | Publicación correcta y árbol de trabajo limpio | Commit bd39f0e y git status |

Las evidencias anteriores identifican resultados observados; las capturas y su publicación en Jira deberán reunirse y verificarse. Los scripts de pruebas aisladas se ejecutaron fuera del repositorio; no se afirma que estén publicados.

## 20. Experiencia personal

Al organizar mis tareas identifiqué las dependencias entre el modelo Product, los servicios de consulta y las interfaces. Relacionar cada actividad con Jira y los requisitos me permitió avanzar por etapas y registrar mis aportaciones mediante commits separados.

La conexión con MongoDB Atlas fue una dificultad importante. Decidí comprobar primero las validaciones de Mongoose y los controladores mediante pruebas aisladas. Después preparé un servidor Express con datos JSON para continuar desarrollando React sin alterar los registros reales. Aprendí a distinguir una prueba simulada de una integración completa.

También tuve que comprobar que el diseño y las fotografías pudieran trasladarse a otra computadora. Instalé las dependencias en una copia temporal, resolví un conflicto de puertos y verifiqué la ejecución antes de publicar los cambios. Esto me permitió entregar una demostración reproducible a mis compañeros.

En un futuro proyecto procuraría verificar antes la conexión a la base de datos, coordinar los contratos de API y registrar las evidencias conforme termino cada prueba. Mantengo pendientes la integración real de MongoDB, JWT, la edición y eliminación desde la interfaz y la revisión del equipo. No considero una tarea oficialmente finalizada únicamente porque su código esté publicado.
