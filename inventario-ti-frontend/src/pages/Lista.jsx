import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ESTADOS } from '../data.js'
import Badge from '../components/Badge.jsx'

export default function Lista({ activos }) {
  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('')
  useEffect(() => { document.title = 'Equipos | Inventario TI' }, [])

  const texto = busqueda.toLowerCase()
  const filtrados = activos.filter((a) => {
    const coincide = [a.codigo, a.tipo, a.marca, a.modelo, a.serie, a.responsable, a.area]
      .join(' ').toLowerCase().includes(texto)
    return coincide && (estado === '' || a.estado === estado)
  })

  return (
    <>
      <h2>Equipos</h2>
      <div className="filtros">
        <input placeholder="Buscar código, serie, responsable..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        <select value={estado} onChange={(e) => setEstado(e.target.value)}>
          <option value="">Todos los estados</option>
          {ESTADOS.map((e) => <option key={e}>{e}</option>)}
        </select>
        <Link className="btn" to="/equipos/nuevo">+ Nuevo equipo</Link>
      </div>
      <div className="tabla">
        <table>
          <thead>
            <tr><th>Código</th><th>Tipo</th><th>Marca / Modelo</th><th>Estado</th><th>Responsable</th><th></th></tr>
          </thead>
          <tbody>
            {filtrados.map((a) => (
              <tr key={a.id}>
                <td>{a.codigo}</td><td>{a.tipo}</td><td>{a.marca} {a.modelo}</td>
                <td><Badge estado={a.estado} /></td><td>{a.responsable}</td>
                <td><Link className="btn sec" to={`/equipos/${a.id}`}>Ver</Link></td>
              </tr>
            ))}
            {filtrados.length === 0 && <tr><td colSpan="6">Sin resultados.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  )
}
