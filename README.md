# Gestor de Videojuegos 🎮

Bienvenido a la aplicación **Gestor de Videojuegos**. Esta es una aplicación que te permite guardar, buscar, editar y eliminar información sobre tus videojuegos favoritos.

### Vistas de la aplicación

<p align="center">
  <img src="./crud/src/assets/image.png" width="800" alt="Gestor de videojuegos">
  <br>
  <img src="./crud/src/assets/Captura%20de%20pantalla%202026-05-07%20234538.png" width="400" alt="Gestor de videojuegos - Vista 1">
  <img src="./crud/src/assets/Captura%20de%20pantalla%202026-05-07%20234603.png" width="400" alt="Gestor de videojuegos - Vista 2">
</p>

## ¿Qué es esta aplicación?

Es una herramienta para que puedas:
- **Agregar nuevos videojuegos** con información como el nombre, año de creación, si tiene mods disponibles y la plataforma
- **Ver todos tus videojuegos** en una lista ordenada y pagada
- **Buscar videojuegos** por nombre rápidamente
- **Editar información** de un videojuego existente
- **Eliminar videojuegos** que ya no quieras en tu lista

La aplicación guarda toda la información en una base de datos, así que no se pierde cuando cierres la aplicación.

## ¿Cómo está organizada?

```
crud/
├── crud/                    # La interfaz visual (lo que ves en la pantalla)
├── crusBackend/             # El servidor que guarda los datos
└── README.md               # Este archivo
```

## ¿Qué necesitas antes de empezar?

Asegúrate de tener instalado:
- **Node.js** y **npm** (puedes descargarlos de https://nodejs.org/)

Para verificar que está instalado, abre la terminal y escribe:
```
node --version
npm --version
```

## Instrucciones para instalar y ejecutar

### Paso 1: Preparar el servidor (backend)

Abre una terminal en la carpeta `crusBackend` y ejecuta:

```
npm install
```

Esto descargará todos los archivos necesarios que usa el servidor.

### Paso 2: Preparar la interfaz (frontend)

Abre otra terminal en la carpeta `crud` y ejecuta:

```
npm install
```

Esto descargará todos los archivos necesarios que usa la interfaz.

### Paso 3: Iniciar el servidor

En la terminal de `crusBackend`, ejecuta:

```
node src/server.js
```

Deberías ver un mensaje que dice: "Backend running on http://localhost:3001"

### Paso 4: Iniciar la interfaz

En la terminal de `crud`, ejecuta:

```
npm run dev
```

Deberías ver un mensaje con la dirección de la aplicación, generalmente: "http://localhost:5173"

### Paso 5: Abrir la aplicación

Abre tu navegador web y ve a la dirección que aparece en el Paso 4 (normalmente http://localhost:5173)

## ¿Cómo se usa la aplicación?

### Agregar un videojuego

1. En el lado izquierdo está el **formulario**
2. Completa todos los campos:
   - **Nombre**: El nombre del videojuego
   - **Año de creación**: El año en que salió
   - **Mods**: Activa o desactiva si el juego puede tener modificaciones
   - **Plataforma**: Selecciona dónde juega (PC, Consola, etc.)
3. Presiona el botón para guardar
4. El videojuego aparecerá en la lista del lado derecho

### Ver, buscar y navegar

En el lado derecho está la **lista de videojuegos**:
- **Buscar**: Escribe el nombre del juego en el cuadro de búsqueda para filtrar la lista
- **Navegar**: Si tienes muchos juegos, usa los botones de página para ver más
- Cada página muestra 10 videojuegos

### Editar un videojuego

1. Presiona el botón **Editar** en el videojuego que quieras modificar
2. Los datos aparecerán en el formulario de la izquierda
3. Cambia lo que necesites
4. Presiona el botón para guardar los cambios

### Eliminar un videojuego

1. Presiona el botón **Eliminar** en el videojuego que quieras borrar
2. Confirma la acción
3. El videojuego desaparecerá de la lista

## Comandos rápidos

Para los que quieren solo copiar y pegar:

### Instalar todo desde cero

```
cd crusBackend
npm install
cd ../crud
npm install
```

### Ejecutar todo (abre dos terminales)

**Terminal 1 - Servidor:**
```
cd crusBackend
node src/server.js
```

**Terminal 2 - Interfaz:**
```
cd crud
npm run dev
```

Luego abre http://localhost:5173 en tu navegador.

## ¿Dónde se guardan mis datos?

Tus videojuegos se guardan en una base de datos llamada SQLite en la carpeta `crusBackend/src/`. Los datos permanecen guardados incluso cuando cierras la aplicación.

## ¿Necesitas ayuda?

Si algo no funciona:

1. Verifica que Node.js esté instalado correctamente
2. Asegúrate de que ambos servidores estén ejecutándose (backend en terminal 1, frontend en terminal 2)
3. Comprueba que la dirección en el navegador es correcta (http://localhost:5173)
4. Si ves errores en la terminal, léelos cuidadosamente - generalmente te dicen qué está mal

## Resumen final

Esta aplicación es tu gestor personal de videojuegos. Guarda, busca, edita y elimina juegos de manera fácil. ¡Que disfrutes! 🎮

## Tecnologías utilizadas

- Frontend: React + Vite
- Backend: Node.js + Express
- Base de datos: SQLite (archivo `games.db` en `crusBackend`)

## Evidencias / Capturas

Agrega aquí capturas de pantalla del sistema funcionando (o una carpeta `docs/` con imágenes). Dejo este espacio para que subas las imágenes antes de publicar el repositorio.

## Uso de IA

en realidad la ia se utilizo para todo, simplemente se le dieron las instrucciones para lograr cada una de las cosas que se pidieron
