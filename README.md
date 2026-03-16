# Entrega Final - Backend 3

**Repositorio:** trabajo_final_backend3_lobeira

## Objetivos
- Documentar el módulo **Users** con Swagger.
- Desarrollar tests funcionales para todos los endpoints del router **adoption.router.js**.
- Crear un **Dockerfile** para generar una imagen del proyecto.
- Subir la imagen del proyecto a **DockerHub** y añadir el enlace en este README.

**Link DockerHub:** [https://hub.docker.com/r/lobeira/backend3-final](https://hub.docker.com/r/lobeira/backend3-final)

---

## Documentación con Swagger
El proyecto incluye documentación de las rutas del módulo **Users** utilizando Swagger.  
Para acceder a la documentación, levantar el servidor y entrar en: http://localhost:8080/api/docs

---

## Tests funcionales
Se desarrollaron tests funcionales para todos los endpoints del router **adoption.router.js**.  
Los tests cubren:
- Casos de éxito.
- Casos de error (ID inexistente, body inválido, etc.).

Para ejecutar los tests:

```bash
npm test

Perfecto, Martinch. Te paso el README.md completo en un solo bloque, listo para copiar y pegar sin cortes:
# Entrega Final - Backend 3

**Repositorio:** trabajo_final_backend3_lobeira

## Objetivos
- Documentar el módulo **Users** con Swagger.
- Desarrollar tests funcionales para todos los endpoints del router **adoption.router.js**.
- Crear un **Dockerfile** para generar una imagen del proyecto.
- Subir la imagen del proyecto a **DockerHub** y añadir el enlace en este README.

**Link DockerHub:** [https://hub.docker.com/r/lobeira/backend3-final](https://hub.docker.com/r/lobeira/backend3-final)

---

## Documentación con Swagger
El proyecto incluye documentación de las rutas del módulo **Users** utilizando Swagger.  
Para acceder a la documentación, levantar el servidor y entrar en:


http://localhost:8080/api/docs

---

## Tests funcionales
Se desarrollaron tests funcionales para todos los endpoints del router **adoption.router.js**.  
Los tests cubren:
- Casos de éxito.
- Casos de error (ID inexistente, body inválido, etc.).

Para ejecutar los tests:

```bash
npm test


Dockerización
El proyecto incluye un Dockerfile que permite generar una imagen reproducible.
Construcción de la imagen
docker build -t backend3-final .


Ejecución del contenedor
docker run -p 8080:8080 lobeira/backend3-final:latest


Imagen en DockerHub
La imagen del proyecto se encuentra disponible en DockerHub en el siguiente enlace:
https://hub.docker.com/r/lobeira/backend3-final

Instrucciones de uso
- Clonar este repositorio.
- Instalar dependencias:
npm install
- Levantar el servidor:
npm start
- Acceder a la documentación Swagger en /api/docs.
- Ejecutar los tests con:
npm test
- Alternativamente, correr el proyecto con Docker siguiendo las instrucciones anteriores.

