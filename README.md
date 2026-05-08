# Gestor de Videojuegos 🎮

Bienvenido a la aplicación **Gestor de Videojuegos**. Esta es una aplicación CRUD completa que te permite guardar, buscar, editar y eliminar información sobre tus videojuegos favoritos.

### Vistas de la aplicación (Evidencias)

<p align="center">
  <img src="./crud/src/assets/image.png" width="800" alt="Gestor de videojuegos">
  <br>
  <img src="./crud/src/assets/Captura%20de%20pantalla%202026-05-07%20234538.png" width="400" alt="Gestor de videojuegos - Vista 1">
  <img src="./crud/src/assets/Captura%20de%20pantalla%202026-05-07%20234603.png" width="400" alt="Gestor de videojuegos - Vista 2">
</p>

## Funcionalidades

Es una herramienta CRUD (Crear, Leer, Actualizar, Borrar) para que puedas:
- **Agregar nuevos videojuegos** con 4 campos obligatorios: el *nombre* (texto), *año de creación* (texto/número), si soporta *mods* (booleano/checkbox) y la *plataforma* (texto).
- **Ver (Consultar) todos tus videojuegos** en una lista ordenada y visualmente atractiva.
- **Buscar videojuegos** por nombre rápidamente mediante un input de filtrado en tiempo real.
- **Editar información** de un registro existente cargando sus datos en el formulario.
- **Eliminar registros** que ya no quieras en tu lista con una alerta de confirmación.

## Tecnologías utilizadas
- **Frontend:** React, Vite, CSS Modules (Diseño UI Minimalista/Editorial)
- **Backend:** Node.js, Express (API REST)
- **Base de Datos:** SQLite (El archivo de DB se llama `games.db` en la carpeta `crusBackend/src/`)

## Estructura del Proyecto

```
crud/
├── crud/                    # Frontend: Interfaz visual (React + Vite)
├── crusBackend/             # Backend: Servidor (Node + Express)
└── README.md                # Este archivo
```

## Instrucciones para instalar y ejecutar

### Requisitos previos
- **Node.js** y **npm** instalados (https://nodejs.org/)

### 1. Preparar e iniciar el Servidor (Backend)
Abre tu terminal, ingresa a la carpeta `crusBackend`, instala las dependencias e inicia el servidor:
```bash
cd crusBackend
npm install
node src/server.js
```
*(Deberías ver: "Backend running on http://localhost:3001")*

### 2. Preparar e iniciar la Interfaz (Frontend)
Abre una **segunda terminal**, ingresa a la carpeta `crud`, instala las dependencias e iníciala:
```bash
cd crud
npm install
npm run dev
```
*(Deberías ver la dirección local, generalmente: http://localhost:5173)*

¡Listo! Solo abre esa dirección `http://localhost:5173` en tu navegador. Tus datos se guardarán de forma permanente gracias a SQLite.

## Uso de Inteligencia Artificial (IA)
En este proyecto, la Inteligencia Artificial (GitHub Copilot / modelos de lenguaje) se utilizó de forma integral para el desarrollo práctico de la aplicación, escribiendo la totalidad del código (Frontend, Backend, y estilos). 

Sin embargo, mi rol fungió como arquitecto de Software. Fui el responsable de tomar todas las decisiones estratégicas de diseño y funcionalidad, estructurar los prompts precisos, guiar la corrección de errores, y dirigir a la IA paso a paso para cumplir estrictamente con los objetivos y requerimientos planteados para este sistema.
