
# CONSTITUTION.md — Constitución personal de Distrito 23

## 1. Información general

- Proyecto: Distrito 23 — Tienda de ropa urbana.
- Responsable: Jesús Alberto Rosario Cortés.
- Carrera: Ingeniería en Sistemas Computacionales.
- Institución: Tecnológico de Estudios Superiores de Chalco.
- Rol: Desarrollador.
- Metodología: Scrum y SDD.
- Sprint: Sprint 0.
- Periodo: 26 de noviembre al 10 de diciembre de 2026.
- Fecha de elaboración: 9 de diciembre de 2026.
- Versión: 1.0.
- Rama personal: jesus-alberto.
- Repositorio: https://github.com/gutzessp-afk/D23

## 2. Propósito del documento

Establecer los principios, compromisos y reglas que
orientan mi participación en el desarrollo de Distrito 23.

El propósito de esta constitución personal es mantener
un desarrollo organizado, seguro y responsable, respetando
los requisitos del proyecto y los acuerdos establecidos
por los integrantes del equipo.

Este documento toma como referencia la constitución
oficial del proyecto, versión 1.0 del 1 de diciembre
de 2026.

Mi constitución personal complementa los acuerdos
generales del equipo, pero no los sustituye ni modifica.

## 3. Principio 1 — Respeto a la especificación

La especificación constituye la referencia principal
para desarrollar las funcionalidades del proyecto.

Durante mi participación utilicé los requisitos
funcionales y las actividades registradas en Jira
para identificar las responsabilidades que me
correspondían.

Mis principales requisitos fueron:

- RF-07: Consulta del catálogo.
- RF-08: Consulta individual de productos.
- RF-09: Registro de prendas.
- RF-10: Actualización de productos.
- RF-11: Eliminación de productos.
- RF-12: Permisos administrativos.
- RF-13: Validación de productos.
- RNF-04: Trazabilidad.

Las funcionalidades adicionales que desarrollé,
como las colecciones exclusivas, el contador
regresivo y el panel administrativo de demostración,
deberán revisarse con el equipo antes de incorporarse
al alcance definitivo.

Me comprometo a no considerar aprobada una nueva
funcionalidad únicamente por haberla implementado
en mi rama personal.

## 4. Principio 2 — Respeto a las tecnologías establecidas

El sistema definitivo deberá respetar las tecnologías
acordadas por el equipo.

### Backend

- Node.js.
- Express.
- MongoDB.
- Mongoose.
- JWT.
- bcrypt.

### Frontend

- React.
- Vite.
- React Router.
- JavaScript.
- CSS.

Durante mi participación utilicé estas tecnologías
para desarrollar los componentes y servicios que
me correspondían.

También respeté la estructura de los dos modelos
principales establecidos:

- User.
- Product.

Mi aportación principal relacionada con los modelos
fue el desarrollo de Product y sus validaciones.

El servidor de demostración utiliza Node.js, Express
y un archivo JSON como almacenamiento temporal.

Esta solución no sustituye MongoDB ni modifica
las tecnologías oficiales del proyecto.

## 5. Principio 3 — Simplicidad y organización

Me comprometo a desarrollar soluciones comprensibles,
organizadas y fáciles de mantener.

Durante el proyecto utilicé componentes reutilizables
para evitar repetir código innecesariamente.

Algunos ejemplos fueron:

- ProductCard para presentar las prendas.
- ProductForm para los formularios.
- services/api.js para centralizar las peticiones.
- Archivos CSS para organizar los estilos.

Las dependencias adicionales deberán justificarse
en el plan correspondiente antes de incorporarse
al sistema definitivo.

Aprendí que una aplicación no necesita tener una
estructura innecesariamente complicada para cumplir
correctamente con sus requisitos.

## 6. Principio 4 — Separación del frontend y backend

El frontend y el backend deberán mantener sus
responsabilidades independientes.

Las pantallas no deberán comunicarse directamente
con la base de datos.

Durante el desarrollo centralicé las peticiones
HTTP mediante el archivo:

frontend/src/services/api.js

La comunicación sigue la siguiente estructura:

Frontend React
    |
Servicio api.js
    |
API REST con Express
    |
Controladores
    |
Mongoose y MongoDB

En la demostración utilicé un archivo JSON en lugar
de MongoDB, conservando la comunicación mediante
solicitudes HTTP.

Esta separación me permitió continuar desarrollando
la interfaz mientras se resolvían las dificultades
de integración con el servidor principal.

## 7. Principio 5 — Validación de la información

Los datos deberán validarse principalmente en
el servidor.

Las validaciones del frontend servirán como apoyo
para mejorar la experiencia del usuario.

Durante mi participación implementé validaciones
en el modelo Product y en el formulario de registro.

Las principales condiciones fueron:

- Nombre obligatorio.
- Categoría válida.
- Precio mayor que cero.
- Máximo dos decimales en el precio.
- Al menos una talla válida.
- Stock entero mayor o igual a cero.
- URL de imagen válida cuando corresponda.
- Referencia al administrador creador.

Realicé pruebas aisladas del modelo y pruebas
del formulario para comprobar el manejo de datos
correctos e incorrectos.

La validación definitiva deberá comprobarse
con el servidor principal integrado.

## 8. Principio 6 — Seguridad y permisos

La seguridad deberá mantenerse durante todas
las etapas del desarrollo.

Me comprometo a respetar las siguientes reglas:

- No publicar contraseñas.
- No publicar credenciales de MongoDB Atlas.
- No publicar tokens JWT.
- No publicar archivos .env reales.
- Utilizar archivos .env.example.
- No modificar registros reales sin autorización.
- Validar los permisos desde el backend.
- No desactivar mecanismos de seguridad para
  facilitar las pruebas.

El sistema definitivo deberá utilizar bcrypt
para almacenar las contraseñas mediante hash.

Los tokens JWT deberán firmarse utilizando una
clave privada y tendrán una duración de una hora,
conforme a la constitución oficial.

Únicamente los administradores podrán crear,
editar y eliminar productos.

Durante mi participación preparé las rutas PUT
y DELETE para recibir los middlewares de
autenticación y autorización.

Cuando estos middlewares no están configurados,
las operaciones permanecen bloqueadas.

Realicé pruebas con autenticación simulada para
comprobar el comportamiento de las rutas ante
diferentes permisos.

La integración con JWT real permanece pendiente
de comprobación en mi rama.

El panel administrativo de demostración no
representa una implementación segura para
producción.

## 9. Principio 7 — Manejo correcto de los precios

Los precios deberán expresarse en pesos
mexicanos, utilizando un máximo de dos decimales.

Durante el desarrollo incorporé validaciones
para evitar precios negativos, iguales a cero
o con una cantidad incorrecta de decimales.

También utilicé Intl.NumberFormat para presentar
los precios de manera consistente en la interfaz.

Los productos deberán mostrar claramente su
precio y disponibilidad.

## 10. Principio 8 — Diseño y usabilidad

Las pantallas deberán respetar el principio
Mobile First y las referencias visuales
establecidas mediante Google Stitch.

Durante mi participación desarrollé una identidad
visual para Distrito 23 basada en:

- Fondos negros y grises oscuros.
- Colores turquesa y cian.
- Estilo urbano e industrial.
- Logotipo de Distrito 23.
- Fotografías de productos.
- Navegación organizada.
- Tarjetas reutilizables.
- Estilos responsivos.

Incorporé 24 fotografías correspondientes a
los productos iniciales de demostración.

También desarrollé la página principal,
el catálogo, las colecciones exclusivas,
las pantallas de detalle y el panel
administrativo de demostración.

La comprobación completa del diseño en
dispositivos móviles y su aprobación por
el equipo permanecen pendientes.

## 11. Principio 9 — Control de versiones

El flujo de trabajo oficial establece:

main
  |
develop
  |
feature/SCRUM-numero

Inicialmente trabajé mediante una rama
correspondiente a SCRUM-31.

Posteriormente el equipo organizó el trabajo
mediante ramas personales.

Mi rama de trabajo es:

jesus-alberto

Esta organización representa una adaptación
del flujo original establecido en la
constitución oficial.

Durante mi participación utilicé Git y GitHub
para registrar y publicar mis aportaciones.

Me comprometo a:

- Revisar los cambios antes de publicarlos.
- Utilizar mensajes descriptivos en los commits.
- Identificar las actividades correspondientes.
- No publicar directamente en main o develop.
- Solicitar revisión mediante Pull Request.
- Respetar las aportaciones de otros integrantes.
- Resolver conflictos de manera coordinada.

La publicación en mi rama personal no significa
que los cambios estén aprobados o integrados
en develop.

## 12. Principio 10 — Criterios de finalización

Una actividad deberá considerarse finalizada
únicamente cuando cumpla los criterios
establecidos por el equipo.

De acuerdo con la Definition of Done:

- Cumple sus criterios de aceptación.
- Funciona correctamente en local.
- El código se encuentra en GitHub.
- Otro integrante revisó el Pull Request.
- La actividad se encuentra en Finalizado en Jira.

Durante mi participación distinguí entre
las funcionalidades implementadas, las
pruebas simuladas y las funcionalidades
integradas definitivamente.

Por esta razón mantuve como pendientes de
integración las actividades que requieren
pruebas reales con MongoDB Atlas y JWT.

No consideraré finalizada una tarea únicamente
porque su código esté publicado en GitHub.

## 13. Principio 11 — Trazabilidad

Cada requisito deberá relacionarse con las
actividades, contribuciones y pruebas
correspondientes.

Durante el desarrollo registré las siguientes
aportaciones:

| Actividad | Commit |
|---|---|
| SCRUM-31 — Estructura frontend | 03f2430 |
| SCRUM-32 — Modelo Product | 80af043 |
| SCRUM-33 — Servicios públicos | a2aae8b |
| SCRUM-34 — Catálogo | 13b90ad |
| SCRUM-38 — Formulario de registro | a500d8e |
| SCRUM-40 — Edición y eliminación | f4cb43c |
| SCRUM-40 — Permisos administrativos | 29bc45d |
| Diseño completo y demostración | bd39f0e |

También realicé las siguientes pruebas:

| Tipo de prueba | Resultado |
|---|---|
| Validaciones aisladas del modelo | 12 de 12 |
| Servicios públicos simulados | 8 de 8 |
| Edición y eliminación simuladas | 8 de 8 |
| Permisos HTTP simulados | 8 de 8 |
| Total de pruebas contabilizadas | 36 de 36 |

Adicionalmente realicé pruebas del formulario,
verificaciones visuales, compilación e
instalación independiente.

Estos resultados deberán relacionarse con
los requisitos y las actividades registradas
en la documentación personal.

Las pruebas contabilizadas no representan
la comprobación completa del sistema integrado.

## 14. Principio 12 — Idioma y comunicación

Los identificadores del código deberán
escribirse en inglés.

Los mensajes para el usuario y la
documentación deberán redactarse en español.

Durante el desarrollo utilicé nombres
como Product, ProductCard, ProductForm,
getProducts y updateProduct.

También incorporé mensajes en español para
facilitar la comprensión de la aplicación.

Me comprometo a mantener una comunicación
respetuosa con los integrantes del equipo
y a informar sobre las dificultades que
puedan afectar las actividades compartidas.

## 15. Compromiso con el trabajo colaborativo

Durante mi participación procuré respetar
las responsabilidades de cada integrante.

Mis aportaciones personales no deberán
sustituir las actividades asignadas a
otros compañeros sin coordinación previa.

Las funcionalidades adicionales deberán
revisarse antes de incorporarse al sistema
principal.

Me comprometo a comunicar los problemas,
registrar los avances y colaborar en la
integración de las funcionalidades.

También procuraré mantener actualizados
mis documentos personales:

- SPEC.md.
- PLAN.md.
- TASK.md.
- AGENT.md.
- CONSTITUTION.md.

Estos documentos deberán reflejar el
estado real de mis aportaciones.

## 16. Compromiso con el uso responsable de IA

Durante el desarrollo utilicé ChatGPT como
herramienta de apoyo para comprender los
requisitos, desarrollar código, analizar
errores y organizar la documentación.

Me comprometo a utilizar la inteligencia
artificial de manera responsable.

Las soluciones propuestas deberán revisarse
y comprobarse mediante pruebas.

No utilizaré resultados inventados como
evidencia de funcionamiento.

Tampoco consideraré que una funcionalidad
está terminada únicamente porque su código
fue generado correctamente.

La responsabilidad de comprender, verificar
e incorporar los cambios corresponde al
desarrollador.

## 17. Experiencia personal al elaborar la constitución

Al revisar y elaborar mi constitución personal
comprendí que el desarrollo de software requiere
establecer principios que permitan mantener
la organización y la calidad del proyecto.

Una de las decisiones más importantes que
tomé fue mantener separada la demostración
del sistema definitivo.

Durante el desarrollo encontré dificultades
para conectar MongoDB Atlas y comprobar
algunas funcionalidades que dependían de
las aportaciones de mis compañeros.

Para continuar con mis actividades desarrollé
un servidor independiente utilizando Node.js,
Express y un archivo JSON.

Esta solución me permitió avanzar con el
frontend sin modificar los datos reales
del equipo.

También comprendí la importancia de mantener
protegidas las operaciones administrativas.

Por esta razón preparé las rutas de edición
y eliminación para permanecer bloqueadas
cuando no se encuentran configurados los
middlewares de seguridad.

Otra dificultad fue comprobar que la aplicación
pudiera ejecutarse fuera de mi instalación
original.

Para resolverla realicé una instalación
independiente, comprobando las dependencias,
la compilación, las fotografías y los datos.

El uso de Git y GitHub me permitió registrar
mis aportaciones y mantener un historial
de los cambios realizados.

La constitución me ayudó a comprender que
desarrollar una funcionalidad no significa
necesariamente que esté lista para integrarse
o utilizarse en producción.

También aprendí que debo respetar los acuerdos
del equipo, verificar mis resultados y comunicar
las limitaciones del trabajo realizado.

En futuros proyectos procuraría establecer
desde el inicio mecanismos de integración,
pruebas y revisión de código que permitan
detectar los problemas con mayor anticipación.

## 18. Declaración final

Me comprometo a respetar los principios
establecidos en la constitución oficial
de Distrito 23 y a mantener una participación
responsable durante el desarrollo del proyecto.

Mis aportaciones deberán cumplir los requisitos,
respetar las responsabilidades del equipo y
contar con evidencias verificables.

Este documento representa mi experiencia,
mis compromisos y los principios aplicados
durante mi participación individual.

No sustituye la constitución oficial del
equipo ni modifica los acuerdos generales
del proyecto.

Responsable:

Jesús Alberto Rosario Cortés.

Ingeniería en Sistemas Computacionales.

Tecnológico de Estudios Superiores de Chalco.
