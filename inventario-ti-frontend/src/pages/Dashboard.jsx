import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ESTADOS } from '../data.js'
import Badge from '../components/Badge.jsx'

const iconos = { Disponible: '✅', Asignado: '👤', 'En reparación': '🛠️', 'De baja': '🗑️' }

export default function Dashboard({ activos, usuario }) {
  useEffect(() => { document.title = 'Dashboard | Inventario TI' }, [])
  const recientes = [...activos].sort((a, b) => b.id - a.id).slice(0, 3)

  return (
    <>
      <section className="banner fondo-hero">
        <div>
          <h2>Hola, {usuario.nombre} 👋</h2>
          <p>Este es el estado actual de los equipos tecnológicos.</p>
        </div>
        <Link className="btn claro" to="/equipos/nuevo">+ Nuevo equipo</Link>
      </section>

      <div className="cards">
        <div className="card"><span className="ico">📦</span><b>{activos.length}</b>Total</div>
        {ESTADOS.map((e) => (
          <div className="card" key={e}>
            <span className="ico">{iconos[e]}</span>
            <b>{activos.filter((a) => a.estado === e).length}</b>{e}
          </div>
        ))}
      </div>

      <h3>Últimos registrados</h3>
      <div className="panel">
        {recientes.map((a) => (
          <p key={a.id}>
            <Link to={`/equipos/${a.id}`}>{a.codigo}</Link> — {a.tipo} {a.marca} <Badge estado={a.estado} />
          </p>
        ))}
        {recientes.length === 0 && <p>No hay equipos registrados.</p>}
      </div>
    </>
  )
}
