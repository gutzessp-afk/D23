
# Especificación personal — Distrito 23 (D23)

## 1. Información general

- Proyecto: Distrito 23 — Tienda de ropa urbana.
- Responsable: Jesús Alberto Rosario Cortés.
- Carrera: Ingeniería en Sistemas Computacionales.
- Institución: Tecnológico de Estudios Superiores de Chalco.
- Rol: Desarrollador.
- Metodología: Scrum y SDD (Spec-Driven Development).
- Sprint: Sprint 0.
- Periodo: 26 de noviembre al 10 de diciembre de 2026.
- Versión del documento: 2.0.
- Fecha de actualización: 9 de diciembre de 2026.
- Rama de trabajo: jesus-alberto.
- Repositorio: https://github.com/gutzessp-afk/D23

## 2. Objetivo

Desarrollar las funcionalidades asignadas para la gestión y
consulta de prendas de Distrito 23, permitiendo que los
visitantes consulten los productos disponibles y que los
administradores puedan agregar, editar y eliminar prendas.

Implementar una interfaz moderna que represente la identidad
de Distrito 23, facilitando la navegación, la consulta de
productos y la administración del inventario.

El desarrollo deberá respetar los requisitos establecidos
en la especificación oficial, las actividades de Jira y
las referencias visuales proporcionadas mediante Google Stitch.

## 3. Alcance personal

Mis responsabilidades dentro del proyecto comprenden:

- Preparación de la estructura del frontend.
- Configuración de React, Vite y React Router.
- Desarrollo del modelo Product mediante Mongoose.
- Implementación de validaciones de productos.
- Desarrollo de servicios públicos de consulta.
- Desarrollo de la pantalla del catálogo.
- Desarrollo del formulario para agregar prendas.
- Implementación de servicios para editar y eliminar prendas.
- Colaboración en las funcionalidades administrativas.
- Documentación y trazabilidad de las actividades.
- Control de versiones mediante Git y GitHub.

Como aportaciones adicionales desarrollé:

- Página principal de Distrito 23.
- Diseño visual urbano con colores negro y turquesa.
- Incorporación del logotipo del proyecto.
- Diseño de tarjetas de productos.
- Incorporación de 24 productos de demostración.
- Incorporación de 24 imágenes de prendas.
- Organización de productos mediante colecciones.
- Diseño de las pantallas de detalle de demostración.
- Contador regresivo para productos de edición limitada.
- Panel administrativo con estadísticas de inventario.
- Servidor independiente para pruebas y demostraciones.
- Documentación para instalar y ejecutar la aplicación.

Las aportaciones adicionales no sustituyen las responsabilidades
oficiales de los demás integrantes ni modifican automáticamente
el alcance aprobado del proyecto.

## 4. Historias y tareas asignadas

### 4.1. H4 — Consultar catálogo y detalle

Historia: SCRUM-19.

Requisitos: RF-07 y RF-08.

Fecha de entrega: 5 de diciembre de 2026.

| Tarea | Descripción | Responsable |
|---|---|---|
| SCRUM-31 | Preparar el esqueleto del frontend | Jesús con Gutz |
| SCRUM-32 | Crear el modelo Product y sus validaciones | Jesús con Gutz |
| SCRUM-33 | Crear los servicios públicos de consulta | Jesús con Gutz |
| SCRUM-34 | Desarrollar la pantalla del catálogo | Jesús |

Actividades relacionadas:

- SCRUM-35: Pantalla de detalle, responsable Carisa.
- SCRUM-36: Pruebas de catálogo y detalle, responsable Areli.

### 4.2. H5 — Agregar prendas

Historia: SCRUM-20.

Requisitos: RF-09 y RF-13.

Fecha de entrega: 7 de diciembre de 2026.

| Tarea | Descripción | Responsable |
|---|---|---|
| SCRUM-38 | Formulario para agregar prendas y mostrar errores | Jesús |

Dependencias:

- SCRUM-37: Servicio protegido para crear productos, Gutz.
- SCRUM-39: Pruebas de creación y validación, Areli.

### 4.3. H6 — Cambiar y borrar prendas

Historia: SCRUM-21.

Requisitos: RF-10, RF-11 y RF-12.

Fecha de entrega: 8 de diciembre de 2026.

| Tarea | Descripción | Responsable |
|---|---|---|
| SCRUM-40 | Servicios protegidos de edición y eliminación | Jesús con Gutz |
| SCRUM-41 | Pantalla de edición y eliminación con confirmación | Carisa con Jesús |

Actividad relacionada:

- SCRUM-42: Pruebas de edición, eliminación y permisos, Areli.

### 4.4. H7 — Documentar con SDD

Historia: SCRUM-22.

Requisito: RNF-04.

Fecha de entrega: 9 de diciembre de 2026.

| Tarea | Descripción | Responsable |
|---|---|---|
| SCRUM-46 | Relacionar tasks.md con Jira y los requisitos | Jesús |

Las responsabilidades anteriores corresponden a la planificación
documentada del proyecto. Su asignación y estado definitivo
deberán verificarse en Jira.

## 5. Requisitos funcionales

### RF-07 — Consultar catálogo

El visitante podrá consultar las prendas sin iniciar sesión.

Criterios de aceptación:

- Mostrar el nombre, categoría y precio de cada producto.
- Mostrar primero los productos más recientes.
- Permitir la consulta pública del catálogo.
- Mostrar un mensaje cuando no existan productos.
- Permitir acceder al detalle de cada prenda.

Implementación personal:

Desarrollé la pantalla del catálogo, las tarjetas de productos
y la comunicación con los servicios de consulta.

Comprobé la presentación de los productos utilizando el servidor
de demostración.

La integración definitiva con MongoDB Atlas deberá comprobarse
con el servidor principal.

### RF-08 — Consultar detalle de una prenda

El visitante podrá consultar la información de una prenda.

Criterios de aceptación:

- Mostrar nombre, descripción, categoría y precio.
- Mostrar tallas disponibles y stock.
- Mostrar "Agotado" cuando el stock sea igual a cero.
- Mostrar "Producto no encontrado" cuando no exista.

Implementación personal:

Desarrollé el servicio de consulta individual mediante el
identificador del producto.

También incorporé una pantalla de detalle en mi versión de
demostración, manteniendo la identidad visual de Distrito 23.

La responsabilidad oficial de la pantalla de detalle corresponde
a Carisa, por lo que la integración definitiva deberá coordinarse
con ella.

### RF-09 — Agregar prendas

El administrador podrá registrar nuevas prendas.

Criterios de aceptación:

- Permitir ingresar la información del producto.
- Validar los datos antes de guardar.
- Registrar al administrador que creó el producto.
- Mostrar el producto registrado en el catálogo.
- Evitar registros duplicados por doble clic en Guardar.

Implementación personal:

Desarrollé el formulario de registro de prendas utilizando React.

El formulario permite capturar nombre, descripción, categoría,
precio, tallas, stock e imagen opcional.

Incorporé mensajes de validación y el bloqueo temporal del
botón de guardado mientras se procesa la solicitud.

Comprobé el registro de productos mediante el servidor de
demostración y su aparición en el catálogo.

La identificación del administrador mediante JWT y el registro
definitivo en MongoDB permanecen pendientes de integración
en mi rama.

### RF-10 — Editar prendas

El administrador podrá modificar los datos de una prenda.

Criterios de aceptación:

- Permitir consultar los datos existentes.
- Permitir modificar la información.
- Validar los cambios realizados.
- Reflejar los cambios en el catálogo.
- Informar cuando el producto no exista.

Implementación personal:

Desarrollé el controlador y la ruta correspondiente al método
PUT para actualizar productos.

Realicé pruebas simuladas de actualización, identificadores
incorrectos, productos inexistentes y datos inválidos.

La pantalla de edición y su integración definitiva con la
base de datos todavía requieren coordinación con el equipo.

### RF-11 — Eliminar prendas

El administrador podrá eliminar productos existentes.

Criterios de aceptación:

- Solicitar confirmación antes de eliminar.
- Eliminar el producto después de confirmar.
- Dejar de mostrar el producto en el catálogo.
- Informar cuando el producto no exista.

Implementación personal:

Desarrollé el controlador y la ruta correspondiente al método
DELETE para eliminar productos.

Comprobé mediante pruebas simuladas la eliminación correcta
y el manejo de productos inexistentes.

La confirmación desde la interfaz y la eliminación real en
MongoDB deberán comprobarse durante la integración definitiva.

### RF-12 — Permisos de administración

Únicamente los usuarios con rol administrador podrán
agregar, editar o eliminar productos.

Criterios de aceptación:

- Rechazar operaciones sin autenticación válida.
- Rechazar operaciones de usuarios sin rol administrador.
- Mantener públicas las consultas del catálogo y detalle.

Implementación personal:

Preparé las rutas de edición y eliminación para recibir los
middlewares de autenticación y autorización del servidor.

Realicé pruebas simuladas con usuarios no autenticados,
usuarios sin permisos y usuarios administradores.

Las rutas de modificación permanecen bloqueadas por defecto
cuando no se proporcionan los middlewares correspondientes.

El servidor de demostración no implementa la autenticación
definitiva y no debe utilizarse como servidor de producción.

### RF-13 — Validación de productos

El sistema deberá validar los datos de las prendas.

Criterios de aceptación:

- El nombre es obligatorio.
- La categoría debe ser válida.
- El precio debe ser mayor que cero.
- Debe existir al menos una talla válida.
- El stock debe ser un número entero mayor o igual a cero.
- Mostrar mensajes claros cuando los datos sean incorrectos.
- No guardar productos con información inválida.

Implementación personal:

Incorporé validaciones mediante Mongoose y en el formulario
de React.

Realicé pruebas con campos vacíos, precios incorrectos,
categorías inválidas, tallas no permitidas y cantidades
negativas o decimales de stock.

Las validaciones del modelo se comprobaron de manera aislada,
sin depender de una conexión activa con MongoDB Atlas.

## 6. Información de los productos

Cada producto deberá considerar los siguientes datos:

| Dato | Identificador | Descripción |
|---|---|---|
| Nombre | name | Nombre de la prenda |
| Descripción | description | Información adicional |
| Categoría | category | Clasificación de la prenda |
| Precio | price | Precio en pesos mexicanos |
| Tallas | sizes | Tallas disponibles |
| Stock | stock | Cantidad disponible |
| Imagen | imageUrl | Referencia de la imagen |
| Creador | createdBy | Administrador que registró el producto |
| Fecha de creación | createdAt | Fecha de registro |
| Fecha de actualización | updatedAt | Fecha de modificación |

En el modelo oficial, cada producto estará relacionado con
el usuario administrador que realizó su registro.

Para la versión de demostración incorporé adicionalmente
el campo collection, utilizado para clasificar las prendas
en diferentes colecciones.

Este campo y las rutas locales de imágenes requieren revisión
antes de incorporarse al modelo definitivo de MongoDB.

## 7. Reglas de negocio

- RN-01: El nombre tendrá entre 2 y 80 caracteres.
- RN-02: El precio será mayor que cero, en MXN y con un
  máximo de dos decimales.
- RN-03: El stock será un número entero mayor o igual a cero.
- RN-04: Las categorías permitidas serán Playeras, Sudaderas,
  Pantalones, Gorras y Accesorios.
- RN-05: Las tallas permitidas serán XS, S, M, L, XL, XXL
  y Única. Cada producto tendrá al menos una talla.
- RN-06: Solo los administradores podrán crear, editar
  o eliminar productos en el sistema definitivo.
- RN-07: El token de acceso tendrá una duración de una hora,
  conforme a la especificación y las decisiones del equipo.

Las reglas deberán respetar las aclaraciones y decisiones
aprobadas por el equipo.

Las funcionalidades adicionales de demostración no modifican
automáticamente estas reglas.

## 8. Requisitos no funcionales

### RNF-01 — Seguridad

- No exponer contraseñas, tokens ni credenciales.
- No publicar archivos .env reales en GitHub.
- Utilizar archivos .env.example como referencia.
- Respetar los mecanismos de autenticación del proyecto.
- Validar permisos y datos en el servidor.
- Diferenciar el servidor de demostración del servidor real.
- Mantener las operaciones administrativas protegidas en
  la implementación definitiva.

### RNF-02 — Manejo de errores

- Mostrar mensajes comprensibles para el usuario.
- Evitar mostrar información interna del servidor.
- Informar cuando una operación no pueda realizarse.
- Manejar errores de comunicación con la API.
- Mostrar estados de carga y ausencia de productos.
- Incorporar imágenes alternativas cuando una fotografía
  no pueda cargarse.

### RNF-03 — Usabilidad

- Mostrar los textos de la interfaz en español.
- Facilitar la navegación entre las pantallas.
- Mantener una apariencia visual consistente.
- Mostrar claramente precios, tallas y existencias.
- Adaptar las pantallas a diferentes tamaños de dispositivos.
- Respetar la identidad visual de Distrito 23.
- Mantener como referencia los diseños de Google Stitch.

La comprobación completa de compatibilidad móvil y la
aprobación final del diseño deberán coordinarse con el equipo.

### RNF-04 — Trazabilidad

Relacionar cada requisito con:

- Historia correspondiente en Jira.
- Subtarea de desarrollo.
- Actividad registrada en tasks.md.
- Commit o Pull Request.
- Evidencia de funcionamiento o prueba.
- Estado real de implementación e integración.

### RNF adicional — Portabilidad de la demostración

La versión de demostración deberá poder ejecutarse desde
una instalación independiente del proyecto.

Deberá incluir:

- Código fuente del frontend.
- Servidor de demostración.
- Archivos package.json y package-lock.json.
- Configuración de ejemplo.
- Datos de los productos.
- Fotografías y logotipo.
- Instrucciones de instalación.

Este requisito adicional corresponde a mi aportación personal
para facilitar la revisión y presentación del proyecto.

## 9. Diseño de la interfaz

El desarrollo visual toma como referencia la identidad de
Distrito 23 y los diseños proporcionados mediante Google Stitch.

Características implementadas:

- Estilo urbano, industrial y tecnológico.
- Fondos negros y grises oscuros.
- Turquesa y cian como colores de énfasis.
- Logotipo de Distrito 23.
- Tipografía de estilo urbano.
- Encabezado y navegación consistentes.
- Tarjetas de productos con fotografías.
- Botones y elementos visuales interactivos.
- Información de precios, tallas y existencias.
- Pie de página.
- Estilos adaptables a diferentes tamaños de pantalla.

### 9.1. Página de inicio

La página de inicio presenta la identidad de Distrito 23,
su logotipo y accesos al catálogo y a las colecciones.

Su objetivo es proporcionar una presentación visual de la
tienda y facilitar la navegación.

### 9.2. Catálogo

El catálogo habitual contiene 12 productos de demostración.

Cada tarjeta muestra:

- Fotografía.
- Nombre.
- Categoría.
- Precio.
- Tallas disponibles.
- Existencias.
- Acceso al detalle.

### 9.3. Colecciones exclusivas

La versión de demostración incorpora tres colecciones:

| Colección | Productos iniciales |
|---|---:|
| D23 Originals | 4 |
| Street Edition | 4 |
| Limited Drop | 4 |

Junto con los 12 productos del catálogo habitual, se cuenta
con un total inicial de 24 productos.

Cada colección dispone de una pantalla independiente con
su propia presentación y productos correspondientes.

### 9.4. Detalle del producto

La pantalla de detalle presenta la fotografía, nombre,
descripción, precio, tallas y existencias de cada prenda.

También permite regresar al catálogo o a la colección
correspondiente.

### 9.5. Limited Drop

Los productos de Limited Drop incorporan un contador
regresivo de edición limitada.

La fecha de finalización configurada es:

7 de enero de 2027 a las 23:59:59, UTC-06:00.

El contador muestra días, horas, minutos y segundos restantes.

También se muestra la cantidad disponible de cada producto.

Esta funcionalidad es visual y no implementa restricciones
de compra en el servidor.

### 9.6. Panel administrativo

El panel administrativo de demostración presenta:

- Cantidad total de productos.
- Existencias totales.
- Cantidad de categorías.
- Inventario de prendas.
- Fotografías de los productos.
- Precios y disponibilidad.
- Acceso al formulario de registro.
- Acceso al detalle de cada producto.

El panel de demostración todavía no cuenta con protección
definitiva mediante JWT.

### 9.7. Formulario administrativo

El formulario permite capturar los datos necesarios para
registrar nuevas prendas.

Incorpora validaciones, mensajes de error y estados de
procesamiento durante el guardado.

La edición y eliminación desde la interfaz permanecen
pendientes en mi versión.

## 10. Restricciones técnicas

El proyecto deberá respetar las tecnologías oficiales:

- React.
- Vite.
- React Router.
- Node.js.
- Express.
- MongoDB.
- Mongoose.
- JWT.
- Git y GitHub.

Se utilizarán los dos modelos oficiales establecidos:

- User.
- Product.

El frontend y el backend permanecerán separados.

Las pantallas deberán comunicarse con el backend mediante
la API y la capa de servicios correspondiente.

No se agregarán dependencias al sistema definitivo sin
justificación y aprobación conforme al plan oficial.

Los identificadores del código estarán en inglés y los
textos para el usuario y la documentación en español.

### 10.1. Endpoints del sistema

| Método | Endpoint | Propósito |
|---|---|---|
| GET | /api/products | Consultar productos |
| GET | /api/products/:id | Consultar una prenda |
| POST | /api/products | Registrar una prenda |
| PUT | /api/products/:id | Actualizar una prenda |
| DELETE | /api/products/:id | Eliminar una prenda |

Las operaciones POST, PUT y DELETE deberán protegerse
mediante autenticación y autorización en el servidor real.

### 10.2. Comunicación entre frontend y backend

El frontend utiliza una capa de servicios ubicada en:

frontend/src/services/api.js

Esta capa permite realizar peticiones HTTP, procesar
respuestas JSON y manejar errores.

La dirección del servidor se configura mediante:

VITE_API_URL=http://localhost:4000/api

El servicio está preparado para enviar un token almacenado
localmente mediante el encabezado Authorization Bearer.

La obtención, expiración y validación real del token requieren
la integración definitiva del módulo de autenticación.

### 10.3. Servidor de demostración

Debido a las dificultades de conexión con MongoDB Atlas
y a las dependencias pendientes del servidor principal,
implementé un entorno independiente de demostración.

Este servidor utiliza Node.js y Express.

Los productos se almacenan en un archivo JSON local.

Archivos principales:

- demo/package.json
- demo/package-lock.json
- demo/prueba-catalogo.js
- demo/productos-respaldo.json

El servidor funciona en el puerto 4000 y permite:

- Consultar todos los productos.
- Consultar un producto por identificador.
- Registrar productos de demostración.

La aplicación frontend funciona en el puerto 5173.

El servidor de demostración no sustituye el backend
definitivo, MongoDB Atlas ni los mecanismos de seguridad.

## 11. Funcionalidades fuera del alcance

No se desarrollarán como parte del MVP actual:

- Carrito de compras.
- Procesamiento de pagos.
- Gestión de pedidos.
- Envíos de productos.
- Registro público de clientes.

Los elementos visuales de Google Stitch que correspondan
a funcionalidades fuera del alcance no implican su
implementación funcional.

El contador de edición limitada tampoco representa un
sistema de ventas, pagos o reservas de productos.

## 12. Aclaraciones pendientes

Las siguientes propuestas deberán respetar las decisiones
del equipo mediante SCRUM-43.

| ID | Propuesta |
|---|---|
| C-01 | Administradores creados mediante un script inicial |
| C-02 | Rol cliente utilizado para pruebas de permisos |
| C-03 | Categorías y tallas establecidas en la especificación |
| C-04 | Precios en pesos mexicanos |
| C-05 | Imagen opcional mediante URL |
| C-06 | Eliminación permanente de productos |
| C-07 | Sin búsqueda, filtros ni paginación |
| C-08 | Token de una hora sin renovación automática |

Estas propuestas no se consideran aprobadas únicamente
por estar incluidas en este documento.

También deberán revisarse las siguientes aportaciones:

- Incorporación del campo collection al modelo Product.
- Compatibilidad de imágenes locales con el backend real.
- Clasificación definitiva de las prendas.
- Integración del panel administrativo con JWT.
- Integración de la interfaz de edición y eliminación.
- Aprobación de las aportaciones visuales adicionales.

## 13. Criterios de finalización

Una tarea se considerará finalizada cuando:

- Cumpla los requisitos funcionales correspondientes.
- Cumpla sus criterios de aceptación.
- Funcione correctamente en el entorno local.
- Respete la estructura y el diseño del proyecto.
- Cuente con las pruebas correspondientes.
- El código se encuentre en GitHub.
- El Pull Request haya sido revisado por otro integrante.
- Los cambios se hayan integrado a develop.
- Las evidencias estén registradas.
- La tarea esté marcada como Finalizado en Jira.

La publicación de una aportación en mi rama personal no
significa automáticamente que la tarea esté finalizada
conforme a todos los criterios oficiales.

## 14. Documentos de referencia

- spec.md oficial del proyecto.
- plan.md oficial del proyecto.
- tasks.md oficial del proyecto.
- constitution.md oficial.
- AGENTS.md oficial.
- Historias y subtareas asignadas en Jira.
- Diseños proporcionados mediante Google Stitch.
- README-DEMO.md.
- Repositorio oficial de Distrito 23.

## 15. Resultados de implementación personal

| Funcionalidad | Resultado |
|---|---|
| Estructura React y Vite | Implementada |
| Modelo Product | Implementado y probado de forma aislada |
| Consulta pública de productos | Implementada y probada de forma simulada |
| Consulta individual | Implementada y probada de forma simulada |
| Catálogo | Implementado y comprobado en la demostración |
| Formulario de registro | Implementado y probado con el servidor demo |
| Controlador de actualización | Implementado y probado de forma simulada |
| Controlador de eliminación | Implementado y probado de forma simulada |
| Permisos administrativos | Preparados y probados con autenticación simulada |
| Página de inicio | Implementada |
| Colecciones exclusivas | Implementadas |
| Fotografías de productos | 24 incorporadas |
| Productos de demostración | 24 registros iniciales |
| Contador regresivo | Implementado |
| Panel administrativo | Implementado para demostración |
| Servidor independiente | Implementado y comprobado |
| Instalación independiente | Comprobada |
| Publicación en GitHub | Completada |
| Conexión real con MongoDB Atlas | Pendiente de comprobación |
| Autenticación JWT definitiva | Pendiente de integración en mi rama |
| Edición y eliminación desde la interfaz | Pendiente |
| Revisión e integración a develop | Pendiente de confirmación |

## 16. Evidencias y trazabilidad en GitHub

| Actividad | Commit |
|---|---|
| SCRUM-31 — Estructura del frontend | 03f2430 |
| SCRUM-32 — Modelo Product | 80af043 |
| SCRUM-33 — Servicios públicos | a2aae8b |
| SCRUM-34 — Catálogo | 13b90ad |
| SCRUM-38 — Formulario de registro | a500d8e |
| SCRUM-40 — Edición y eliminación | f4cb43c |
| SCRUM-40 — Permisos administrativos | 29bc45d |
| Diseño completo y servidor demo | bd39f0e |

Rama personal:

https://github.com/gutzessp-afk/D23/tree/jesus-alberto

Commit del diseño completo:

https://github.com/gutzessp-afk/D23/commit/bd39f0e

La publicación del diseño completo incorporó 48 archivos
modificados o nuevos, incluyendo las 24 fotografías,
los componentes, los estilos y el servidor de demostración.

## 17. Pruebas realizadas

Durante el desarrollo realicé las siguientes verificaciones:

- 12 pruebas aisladas de validación del modelo Product.
- 8 pruebas simuladas de los servicios públicos de consulta.
- 8 pruebas simuladas de actualización y eliminación.
- 8 pruebas HTTP con autenticación y permisos simulados.
- Pruebas de validación del formulario de registro.
- Registro de productos mediante el servidor demo.
- Comprobación visual del catálogo y las colecciones.
- Comprobación de la navegación.
- Ejecución de npm run lint.
- Ejecución de npm run build.
- Instalación independiente de las dependencias.
- Ejecución de la aplicación desde una copia independiente.

En la instalación independiente se instalaron 65 paquetes
del servidor de demostración y 149 paquetes del frontend.

NPM reportó cero vulnerabilidades en ambas instalaciones
en el momento de la prueba.

La compilación del frontend procesó 43 módulos correctamente.

La copia independiente permitió comprobar que las imágenes,
el diseño y los datos no dependían exclusivamente de mi
instalación original.

Las pruebas simuladas no sustituyen las pruebas definitivas
con MongoDB Atlas y JWT.

## 18. Experiencia personal

Al elaborar mi especificación personal identifiqué las
funcionalidades que me correspondían y las relacioné con
los requisitos oficiales del proyecto.

Este documento me permitió comprender que no debía comenzar
a programar únicamente tomando como referencia la apariencia
de la tienda, sino que también debía considerar los datos,
las validaciones, los permisos y las responsabilidades
de cada integrante.

Una de las principales dificultades que encontré fue la
dependencia entre mis actividades y las funcionalidades
que estaban desarrollando mis compañeros.

También enfrenté dificultades para establecer la conexión
con MongoDB Atlas, lo que impedía comprobar directamente
algunas operaciones con la base de datos real.

Para continuar con el desarrollo decidí utilizar pruebas
aisladas y un servidor de demostración independiente.

Esta decisión me permitió avanzar con el catálogo, el
formulario, las colecciones y el diseño visual sin modificar
las credenciales ni los datos reales del equipo.

Durante el desarrollo comprendí la importancia de mantener
actualizada la especificación, ya que las funcionalidades
implementadas fueron aumentando conforme avanzaba el proyecto.

La incorporación de fotografías, colecciones y un panel
administrativo permitió mejorar la presentación de la
aplicación, pero también generó nuevas consideraciones
para su integración con el backend definitivo.

Finalmente, la especificación me ayudó a diferenciar los
requisitos originales, las aportaciones adicionales y
las funcionalidades que todavía requieren integración.

## 19. Consideraciones finales

Este documento representa mi especificación personal y
las aportaciones realizadas durante el desarrollo de
Distrito 23.

No sustituye la especificación oficial del equipo.

Los resultados registrados corresponden a las actividades
que desarrollé y comprobé hasta la fecha de actualización.

Las funcionalidades de demostración deberán distinguirse
de las funcionalidades integradas con el servidor real.

Las tareas pendientes deberán revisarse con los integrantes
responsables antes de considerarse finalizadas.
