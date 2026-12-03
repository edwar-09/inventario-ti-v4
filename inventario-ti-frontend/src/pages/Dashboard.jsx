import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ESTADOS, COLOR_ESTADO, nombreIcono } from '../data.js'
import Badge from '../components/Badge.jsx'
import Icono from '../components/Icono.jsx'
import Contador from '../components/Contador.jsx'

const KPI = {
  'Disponible': { ico: 'check', cl: 'k-disp' },
  'Asignado': { ico: 'user', cl: 'k-asig' },
  'En reparación': { ico: 'tool', cl: 'k-rep' },
  'De baja': { ico: 'archive', cl: 'k-baja' }
}

export default function Dashboard({ activos, usuario }) {
  useEffect(() => { document.title = 'Dashboard | Inventario TI' }, [])

  const total = activos.length
  const pct = (n) => (total ? Math.round((n / total) * 100) : 0)
  const porEstado = ESTADOS.map((e) => ({ e, n: activos.filter((a) => a.estado === e).length }))
  const recientes = [...activos].sort((a, b) => b.id - a.id).slice(0, 6)

  const conteo = activos.reduce((acc, a) => ({ ...acc, [a.tipo]: (acc[a.tipo] || 0) + 1 }), {})
  const porTipo = Object.entries(conteo).sort((a, b) => b[1] - a[1])
  const max = Math.max(1, ...porTipo.map(([, n]) => n))

  // Gráfica de dona: cada estado ocupa una parte del círculo (360 grados)
  let acum = 0
  const tramos = porEstado.filter((x) => x.n > 0).map(({ e, n }) => {
    const ini = acum
    acum += (n / total) * 360
    return `${COLOR_ESTADO[e]} ${ini}deg ${acum}deg`
  })
  const dona = total ? `conic-gradient(${tramos.join(',')})` : '#e5e7f0'

  return (
    <>
      <section className="banner-panel">
        <div>
          <span className="ph-ruta">{'// dashboard'}</span>
          <h2>Hola, {usuario.nombre} <span className="mano">👋</span></h2>
          <p>Resumen del inventario de equipos tecnológicos de tu organización.</p>
          <div className="banner-chips">
            {porEstado.map(({ e, n }) => (
              <span className="chip" key={e} style={{ '--c': COLOR_ESTADO[e] }}><i />{n} {e.toLowerCase()}</span>
            ))}
          </div>
          <Link className="btn claro" to="/equipos/nuevo"><Icono n="plus" size={16} />Nuevo equipo</Link>
        </div>
        <img className="banner-img" src="/img/ilustracion.svg" alt="" />
      </section>

      <div className="kpis">
        <div className="kpi k-total" style={{ '--i': 0 }}>
          <div className="kpi-top"><span className="kpi-lbl">Total</span><span className="kpi-chip"><Icono n="box" /></span></div>
          <b><Contador valor={total} /></b>
          <div className="kpi-bar"><i style={{ width: total ? '100%' : '0%' }} /></div>
          <small>equipos registrados</small>
        </div>
        {porEstado.map(({ e, n }, i) => (
          <div className={'kpi ' + KPI[e].cl} key={e} style={{ '--i': i + 1 }}>
            <div className="kpi-top"><span className="kpi-lbl">{e}</span><span className="kpi-chip"><Icono n={KPI[e].ico} /></span></div>
            <b><Contador valor={n} /></b>
            <div className="kpi-bar"><i style={{ width: `${pct(n)}%` }} /></div>
            <small>{pct(n)}% del total</small>
          </div>
        ))}
      </div>

      <div className="dash-grid">
        <section className="caja">
          <div className="caja-t"><h3><Icono n="bars" size={17} />Equipos por tipo</h3></div>
          <div className="caja-c">
            {porTipo.map(([t, n]) => (
              <div className="tipo-fila" key={t}>
                <span className="tipo-nombre"><span className="ic"><Icono n={nombreIcono(t)} size={16} /></span>{t}</span>
                <div className="tipo-barra"><i style={{ width: `${(n / max) * 100}%` }} /></div>
                <b className="tipo-n"><Contador valor={n} /></b>
              </div>
            ))}
            {porTipo.length === 0 && <p className="vacio">Sin datos.</p>}
          </div>
        </section>

        <section className="caja">
          <div className="caja-t"><h3><Icono n="pie" size={17} />Estado del inventario</h3></div>
          <div className="caja-c donut-wrap">
            <div className="donut">
              <div className="anillo" style={{ background: dona }} />
              <div className="donut-c"><b><Contador valor={total} /></b><small>equipos</small></div>
            </div>
            <div className="leyenda">
              {porEstado.map(({ e, n }) => (
                <div key={e} style={{ '--c': COLOR_ESTADO[e] }}><i />{e}<b><Contador valor={n} /></b></div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="caja">
        <div className="caja-t">
          <h3><Icono n="list" size={17} />Últimos registrados</h3>
          <Link to="/equipos">Ver todos →</Link>
        </div>
        <div className="tabla">
          <table>
            <thead>
              <tr><th>Código</th><th>Equipo</th><th>Marca / Modelo</th><th>Responsable</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {recientes.map((a) => (
                <tr key={a.id}>
                  <td><Link className="cod" to={`/equipos/${a.id}`}>{a.codigo}</Link></td>
                  <td><span className="celda-tipo"><span className="ic"><Icono n={nombreIcono(a.tipo)} size={15} /></span>{a.tipo}</span></td>
                  <td>{a.marca} {a.modelo}</td>
                  <td>{a.responsable || <span className="mono">— sin asignar</span>}</td>
                  <td><Badge estado={a.estado} /></td>
                </tr>
              ))}
              {recientes.length === 0 && <tr><td className="vacio" colSpan="5">No hay equipos registrados.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
