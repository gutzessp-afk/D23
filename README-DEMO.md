
# DISTRITO 23 - Versión de demostración

## Descripción

Sistema web de ropa urbana desarrollado con React, Vite,
Node.js y Express.

Esta versión incluye el diseño actualizado, las fotografías,
las colecciones y las funcionalidades de demostración.

## Requisitos

- Node.js 24
- NPM
- Visual Studio Code

## Descargar el proyecto

Repositorio:
https://github.com/gutzessp-afk/D23

Rama: jesus-alberto

Descargar el ZIP de la rama y extraer su contenido.

Abrir la carpeta extraída con Visual Studio Code.

## 1. Iniciar el servidor de demostración

Abrir una terminal desde la carpeta principal del proyecto.

Ejecutar:

    cd demo
    npm ci
    npm start

El servidor estará disponible en:

http://localhost:4000/api/products

Mantener esta terminal abierta.

## 2. Iniciar el frontend

Abrir una segunda terminal desde la carpeta principal.

Ejecutar:

    cd frontend
    npm ci
    Copy-Item .env.example .env
    npm run dev -- --host localhost --port 5173 --strictPort

Abrir en el navegador:

http://localhost:5173/

## Funcionalidades incluidas

- Página de inicio.
- Diseño urbano negro y turquesa.
- Logotipo de Distrito 23.
- 24 productos con sus respectivas fotografías.
- Catálogo habitual con 12 productos.
- D23 Originals con 4 productos.
- Street Edition con 4 productos.
- Limited Drop con 4 productos.
- Consulta individual de productos.
- Precios, descripciones, tallas y existencias.
- Contador regresivo de Limited Drop.
- Panel administrativo.
- Estadísticas de inventario.
- Formulario de registro de productos.
- Validaciones del formulario.

## Consideraciones

Esta versión utiliza un servidor de demostración
independiente con datos almacenados localmente en JSON.

No requiere una conexión a MongoDB Atlas.

Los productos registrados durante la demostración se
guardan en el archivo JSON local.

El contador de Limited Drop finaliza el 7 de enero de 2027
a las 23:59:59, hora del centro de México.

La restricción de venta por tiempo limitado es visual.

La integración definitiva con MongoDB Atlas,
la autenticación administrativa y la edición y eliminación
desde la interfaz siguen pendientes.

