import express from 'express'
import cors from 'cors'
import database from './db.js'

const app = express()
const port = process.env.PORT ?? 3001

const toVideojuego = (row) => ({
  id: row.id,
  nombre: row.nombre,
  anioCreacion: row.anioCreacion,
  mods: Boolean(row.mods),
  plataforma: row.plataforma,
})

const readVideojuegoById = database.prepare(
  'SELECT id, nombre, anioCreacion, mods, plataforma FROM videojuegos WHERE id = ?',
)

const listVideojuegos = database.prepare(
  'SELECT id, nombre, anioCreacion, mods, plataforma FROM videojuegos ORDER BY id DESC',
)

const insertVideojuego = database.prepare(
  'INSERT INTO videojuegos (nombre, anioCreacion, mods, plataforma) VALUES (?, ?, ?, ?)',
)

const updateVideojuego = database.prepare(
  'UPDATE videojuegos SET nombre = ?, anioCreacion = ?, mods = ?, plataforma = ? WHERE id = ?',
)

const deleteVideojuego = database.prepare('DELETE FROM videojuegos WHERE id = ?')

app.use(cors())
app.use(express.json())

app.get('/api/videojuegos', (_request, response) => {
  const videojuegos = listVideojuegos.all().map(toVideojuego)

  response.json(videojuegos)
})

app.get('/api/videojuegos/:id', (request, response) => {
  const videojuego = readVideojuegoById.get(request.params.id)

  if (!videojuego) {
    response.status(404).json({ message: 'Videojuego no encontrado' })
    return
  }

  response.json(toVideojuego(videojuego))
})

app.post('/api/videojuegos', (request, response) => {
  const { nombre, anioCreacion, mods, plataforma } = request.body

  if (!nombre || !anioCreacion || !plataforma) {
    response.status(400).json({ message: 'Faltan datos obligatorios' })
    return
  }

  const result = insertVideojuego.run(nombre, anioCreacion, mods ? 1 : 0, plataforma)

  response.status(201).json({
    id: result.lastInsertRowid,
    nombre,
    anioCreacion,
    mods: Boolean(mods),
    plataforma,
  })
})

app.put('/api/videojuegos/:id', (request, response) => {
  const { nombre, anioCreacion, mods, plataforma } = request.body

  if (!nombre || !anioCreacion || !plataforma) {
    response.status(400).json({ message: 'Faltan datos obligatorios' })
    return
  }

  const result = updateVideojuego.run(
    nombre,
    anioCreacion,
    mods ? 1 : 0,
    plataforma,
    request.params.id,
  )

  if (result.changes === 0) {
    response.status(404).json({ message: 'Videojuego no encontrado' })
    return
  }

  response.json({
    id: Number(request.params.id),
    nombre,
    anioCreacion,
    mods: Boolean(mods),
    plataforma,
  })
})

app.delete('/api/videojuegos/:id', (request, response) => {
  const result = deleteVideojuego.run(request.params.id)

  if (result.changes === 0) {
    response.status(404).json({ message: 'Videojuego no encontrado' })
    return
  }

  response.status(204).send()
})

app.get('/health', (_request, response) => {
  response.json({ ok: true })
})

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`)
})
