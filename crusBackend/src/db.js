import { DatabaseSync } from 'node:sqlite'

const database = new DatabaseSync('games.db')

database.exec(`
  CREATE TABLE IF NOT EXISTS videojuegos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    anioCreacion TEXT NOT NULL,
    mods INTEGER NOT NULL DEFAULT 0,
    plataforma TEXT NOT NULL
  )
`)

export default database
