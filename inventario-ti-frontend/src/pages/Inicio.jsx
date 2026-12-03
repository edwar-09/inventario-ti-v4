import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const funciones = [
  { ico: '📦', t: 'Inventario centralizado', d: 'Registra laptops, PC, monitores, impresoras y más en un solo lugar.' },
  { ico: '👤', t: 'Responsables y áreas', d: 'Sabe quién tiene cada equipo y en qué área se encuentra.' },
  { ico: '🛠️', t: 'Control de estados', d: 'Disponible, asignado, en reparación o de baja, siempre actualizado.' },
  { ico: '🔎', t: 'Búsqueda rápida', d: 'Encuentra un equipo por código, serie, marca o responsable en segundos.' },
  { ico: '🔐', t: 'Acceso seguro', d: 'Inicio de sesión con roles y contraseñas cifradas.' },
  { ico: '📱', t: 'Desde cualquier dispositivo', d: 'Diseño adaptable a celular, tablet y computadora.' }
]
const pasos = ['Inicia sesión', 'Registra tus equipos', 'Asigna y haz seguimiento']

export default function Inicio() {
  useEffect(() => { document.title = 'Inventario TI | Control de activos tecnológicos' }, [])
  return (
    <div className="landing">
      <div className="top">
        <span className="marca">🖥️ Inventario TI</span>
        <Link className="btn claro" to="/login">Iniciar sesión</Link>
      </div>

      <section className="hero fondo-hero">
        <div>
          <h1>Controla todos tus equipos tecnológicos en un solo lugar</h1>
          <p>Un sistema simple para registrar, asignar y dar seguimiento a los activos TI de tu institución o empresa.</p>
          <div className="acciones">
            <Link className="btn grande" to="/login">Ingresar al sistema</Link>
            <a className="btn sec grande" href="#funciones">Ver funciones</a>
          </div>
        </div>
        <img src="/img/ilustracion.svg" alt="Servidor, monitor y laptop" />
      </section>

      <section id="funciones" className="seccion">
        <h2>Todo lo que necesitas para tus activos TI</h2>
        <p className="sub">Menos hojas de cálculo, más control.</p>
        <div className="rejilla">
          {funciones.map((f) => (
            <div className="tarjeta" key={f.t}>
              <div className="ico">{f.ico}</div>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pasos">
        <div className="seccion">
          <h2>Cómo funciona</h2>
          <p className="sub">Tres pasos para empezar.</p>
          <div className="rejilla">
            {pasos.map((p, i) => (
              <div className="paso" key={p}><b>{i + 1}</b><h3>{p}</h3></div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta fondo-hero">
        <h2>¿Listo para ordenar tu inventario?</h2>
        <Link className="btn claro grande" to="/login">Iniciar sesión</Link>
      </section>

      <footer>© 2026 Inventario TI · Sistema de control de activos tecnológicos</footer>
    </div>
  )
}
