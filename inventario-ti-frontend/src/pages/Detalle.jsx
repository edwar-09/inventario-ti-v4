import { Fragment, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Icono from '../components/Icono.jsx'
import { nombreIcono } from '../data.js'

export default function Detalle({ activos, eliminar, rol }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const a = activos.find((x) => x.id === Number(id))
  useEffect(() => { document.title = (a ? a.codigo : 'Detalle') + ' | Inventario TI' }, [a])

  if (!a) return <p>Equipo no encontrado. <Link to="/equipos">Volver</Link></p>

  const borrar = async () => {
    if (!window.confirm('¿Eliminar este equipo?')) return
    try {
      await eliminar(a.id)
      navigate('/equipos')
    } catch (err) {
      window.alert(err.message)
    }
  }
  const especificaciones = [['Tipo', a.tipo], ['Marca', a.marca || '—'], ['Modelo', a.modelo || '—'], ['N° de serie', a.serie || '—']]
  const asignacion = [['Responsable', a.responsable || '—'], ['Área', a.area || '—'], ['Fecha de compra', a.fechaCompra || '—']]

  return (
    <>
      <PageHeader ruta="equipos / detalle" titulo={<span className="titulo-cod">{a.codigo}</span>} subtitulo={`${a.tipo} ${a.marca} ${a.modelo}`}>
        <Badge estado={a.estado} />
      </PageHeader>

      <div className="det-grid">
        <section className="caja">
          <div className="caja-t"><h3><Icono n={nombreIcono(a.tipo)} size={17} />Especificaciones</h3></div>
          <dl className="dl caja-c">
            {especificaciones.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}
          </dl>
        </section>
        <section className="caja">
          <div className="caja-t"><h3><Icono n="user" size={17} />Asignación</h3></div>
          <dl className="dl caja-c">
            {asignacion.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}
          </dl>
        </section>
      </div>

      <section className="caja" style={{ marginBottom: 18 }}>
        <div className="caja-t"><h3><Icono n="list" size={17} />Observaciones</h3></div>
        <div className="caja-c">{a.observaciones || '—'}</div>
      </section>

      <div className="acc">
        <Link className="btn" to={`/equipos/${a.id}/editar`}><Icono n="edit" size={16} />Editar</Link>
        {rol === 'admin' && <button className="btn del" onClick={borrar}><Icono n="trash" size={16} />Eliminar</button>}
        <Link className="btn ghost" to="/equipos"><Icono n="back" size={16} />Volver</Link>
      </div>
    </>
  )
}
