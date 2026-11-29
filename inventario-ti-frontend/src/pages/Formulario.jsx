import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ESTADOS, TIPOS } from '../data.js'

const vacio = { codigo: '', tipo: TIPOS[0], marca: '', modelo: '', serie: '', estado: 'Disponible', responsable: '', area: '', fechaCompra: '', observaciones: '' }

export default function Formulario({ activos, guardar }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const existente = id ? activos.find((a) => a.id === Number(id)) : null
  const [datos, setDatos] = useState(existente || vacio)
  const [error, setError] = useState('')

  useEffect(() => { document.title = (id ? 'Editar' : 'Nuevo') + ' equipo | Inventario TI' }, [id])

  if (id && !existente) return <p>Equipo no encontrado. <Link to="/equipos">Volver</Link></p>

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value })

  const enviar = async (e) => {
    e.preventDefault()
    if (!datos.codigo.trim()) return setError('El código es obligatorio.')
    try {
      await guardar({ ...datos, codigo: datos.codigo.trim() })
      navigate('/equipos')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <h2>{id ? 'Editar equipo' : 'Nuevo equipo'}</h2>
      {error && <p className="error">{error}</p>}
      <form className="grid" onSubmit={enviar}>
        <label>Código *<input name="codigo" value={datos.codigo} onChange={cambiar} /></label>
        <label>Tipo<select name="tipo" value={datos.tipo} onChange={cambiar}>{TIPOS.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Marca<input name="marca" value={datos.marca} onChange={cambiar} /></label>
        <label>Modelo<input name="modelo" value={datos.modelo} onChange={cambiar} /></label>
        <label>N° de serie<input name="serie" value={datos.serie} onChange={cambiar} /></label>
        <label>Estado<select name="estado" value={datos.estado} onChange={cambiar}>{ESTADOS.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label>Responsable<input name="responsable" value={datos.responsable} onChange={cambiar} /></label>
        <label>Área<input name="area" value={datos.area} onChange={cambiar} /></label>
        <label>Fecha de compra<input type="date" name="fechaCompra" value={datos.fechaCompra} onChange={cambiar} /></label>
        <label className="full">Observaciones<textarea name="observaciones" rows="3" value={datos.observaciones} onChange={cambiar} /></label>
        <div className="full">
          <button className="btn" type="submit">Guardar</button>{' '}
          <Link className="btn sec" to="/equipos">Cancelar</Link>
        </div>
      </form>
    </>
  )
}
