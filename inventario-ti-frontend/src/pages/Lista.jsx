import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ESTADOS, nombreIcono } from '../data.js'
import Badge from '../components/Badge.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Icono from '../components/Icono.jsx'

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
      <PageHeader ruta="equipos" titulo="Equipos" subtitulo={`Mostrando ${filtrados.length} de ${activos.length} equipos`}>
        <Link className="btn" to="/equipos/nuevo"><Icono n="plus" size={16} />Nuevo equipo</Link>
      </PageHeader>

      <section className="caja">
        <div className="toolbar">
          <div className="buscar">
            <Icono n="search" size={17} />
            <input placeholder="Buscar por código, serie, responsable..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
          </div>
          <select value={estado} onChange={(e) => setEstado(e.target.value)}>
            <option value="">Todos los estados</option>
            {ESTADOS.map((e) => <option key={e}>{e}</option>)}
          </select>
        </div>

        <div className="tabla">
          <table>
            <thead>
              <tr><th>Código</th><th>Tipo</th><th>Marca / Modelo</th><th>N° de serie</th><th>Responsable</th><th>Área</th><th>Estado</th><th></th></tr>
            </thead>
            <tbody>
              {filtrados.map((a) => (
                <tr key={a.id}>
                  <td><Link className="cod" to={`/equipos/${a.id}`}>{a.codigo}</Link></td>
                  <td><span className="celda-tipo"><span className="ic"><Icono n={nombreIcono(a.tipo)} size={15} /></span>{a.tipo}</span></td>
                  <td>{a.marca} {a.modelo}</td>
                  <td><span className="mono">{a.serie || '—'}</span></td>
                  <td>{a.responsable || <span className="mono">—</span>}</td>
                  <td>{a.area || <span className="mono">—</span>}</td>
                  <td><Badge estado={a.estado} /></td>
                  <td><Link className="btn ghost peq" to={`/equipos/${a.id}`}><Icono n="eye" size={15} />Ver</Link></td>
                </tr>
              ))}
              {filtrados.length === 0 && <tr><td className="vacio" colSpan="8">Sin resultados.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
