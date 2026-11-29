import { useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'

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
  const filas = [
    ['Tipo', a.tipo], ['Marca', a.marca], ['Modelo', a.modelo], ['N° de serie', a.serie],
    ['Responsable', a.responsable || '—'], ['Área', a.area || '—'],
    ['Fecha de compra', a.fechaCompra || '—'], ['Observaciones', a.observaciones || '—']
  ]

  return (
    <>
      <h2>{a.codigo} <Badge estado={a.estado} /></h2>
      <div className="panel">
        {filas.map(([k, v]) => <p key={k}><strong>{k}:</strong> {v}</p>)}
      </div>
      <p>
        <Link className="btn" to={`/equipos/${a.id}/editar`}>Editar</Link>{' '}
        {rol === 'admin' && <><button className="btn del" onClick={borrar}>Eliminar</button>{' '}</>}
        <Link className="btn sec" to="/equipos">Volver</Link>
      </p>
    </>
  )
}
