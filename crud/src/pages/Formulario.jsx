import { useEffect, useState } from 'react'
import styles from '../styles/Formulario.module.css'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export default function Formulario() {
  const [videojuegos, setVideojuegos] = useState([])
  const [form, setForm] = useState({ nombre: '', anioCreacion: '', mods: false, plataforma: '' })
  const [editingId, setEditingId] = useState(null)
  const [query, setQuery] = useState('')

  const fetchList = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/videojuegos`)
      const data = await res.json()
      setVideojuegos(data)
    } catch (err) {
      console.error('Error fetching list', err)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        const res = await fetch(`${API_BASE}/api/videojuegos/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Actualizar falló')
      } else {
        const res = await fetch(`${API_BASE}/api/videojuegos`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Crear falló')
      }
      setForm({ nombre: '', anioCreacion: '', mods: false, plataforma: '' })
      setEditingId(null)
      fetchList()
    } catch (err) {
      console.error(err)
    }
  }

  const handleEdit = (item) => {
    setForm({ nombre: item.nombre, anioCreacion: item.anioCreacion, mods: item.mods, plataforma: item.plataforma })
    setEditingId(item.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este videojuego?')) return
    try {
      const res = await fetch(`${API_BASE}/api/videojuegos/${id}`, { method: 'DELETE' })
      if (res.status !== 204) throw new Error('Eliminar falló')
      fetchList()
    } catch (err) {
      console.error(err)
    }
  }

  const filtered = videojuegos.filter((v) => v.nombre.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className={styles.appContainer}>
      <header className={styles.header}>
        <h1>Vault</h1>
        <p className={styles.subtitle}>Gestor de videojuegos minimalista</p>
      </header>

      <main className={styles.mainGrid}>
        <section className={styles.formSection}>
          <h2>{editingId ? 'Editar registro' : 'Nuevo ingreso'}</h2>
          <form onSubmit={handleSubmit} className={styles.editorialForm}>
            <label>
              Título
              <input name="nombre" type="text" value={form.nombre} onChange={handleChange} required placeholder="Ej. Hollow Knight" />
            </label>
            <label>
              Año de lanzamiento
              <input name="anioCreacion" type="text" value={form.anioCreacion} onChange={handleChange} required placeholder="YYYY" />
            </label>
            <label>
              Plataforma
              <input name="plataforma" type="text" value={form.plataforma} onChange={handleChange} required placeholder="PC, PS5, Switch..." />
            </label>
            <label className={styles.checkboxLabel}>
              <input name="mods" type="checkbox" checked={form.mods} onChange={handleChange} /> 
              <span>Soporta Mods</span>
            </label>
            <div className={styles.formActions}>
              <button type="submit" className={styles.btnPrimary}>{editingId ? 'Guardar Cambios' : 'Registrar'}</button>
              <button type="button" className={styles.btnGhost} onClick={() => { setForm({ nombre: '', anioCreacion: '', mods: false, plataforma: '' }); setEditingId(null) }}>Limpiar</button>
            </div>
          </form>
        </section>

        <section className={styles.listSection}>
          <div className={styles.listHeader}>
            <input 
              className={styles.searchInput}
              placeholder="Buscar título..." 
              value={query} 
              onChange={(e) => setQuery(e.target.value)} 
            />
            <button onClick={fetchList} className={styles.btnGhost}>Refrescar</button>
          </div>

          {filtered.length === 0 ? (
            <p className={styles.emptyState}>No hay piezas en tu colección.</p>
          ) : (
            <div className={styles.tableContainer}>
              <table className={styles.editorialTable}>
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Año</th>
                    <th>Plataforma</th>
                    <th>Mods</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((v) => (
                    <tr key={v.id}>
                      <td className={styles.tdName}>{v.nombre}</td>
                      <td>{v.anioCreacion}</td>
                      <td>{v.plataforma}</td>
                      <td>{v.mods ? 'Sí' : '—'}</td>
                      <td className={styles.actions}>
                        <button className={styles.btnAction} onClick={() => handleEdit(v)}>Editar</button>
                        <button className={styles.btnDanger} onClick={() => handleDelete(v.id)}>Eliminar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
