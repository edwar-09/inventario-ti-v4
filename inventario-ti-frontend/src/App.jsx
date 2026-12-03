import { useEffect, useState } from 'react'
import { Routes, Route, NavLink, Navigate, useLocation } from 'react-router-dom'
import { obtenerActivos, crearActivo, actualizarActivo, eliminarActivo, cerrarSesion, usuarioGuardado } from './api.js'
import Inicio from './pages/Inicio.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Lista from './pages/Lista.jsx'
import Formulario from './pages/Formulario.jsx'
import Detalle from './pages/Detalle.jsx'
import Icono from './components/Icono.jsx'

export default function App() {
  const [usuario, setUsuario] = useState(usuarioGuardado())
  const [activos, setActivos] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const { pathname } = useLocation()

  // Si el token vence, api.js avisa con este evento y se vuelve al login
  useEffect(() => {
    const salir = () => setUsuario(null)
    window.addEventListener('sesion-expirada', salir)
    return () => window.removeEventListener('sesion-expirada', salir)
  }, [])

  // Carga los equipos cuando hay un usuario con sesión iniciada
  useEffect(() => {
    if (!usuario) { setActivos([]); return }
    setCargando(true)
    setError('')
    obtenerActivos()
      .then(setActivos)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }, [usuario])

  const guardar = async (activo) => {
    if (activo.id) {
      const actualizado = await actualizarActivo(activo)
      setActivos(activos.map((a) => (a.id === actualizado.id ? actualizado : a)))
    } else {
      const creado = await crearActivo(activo)
      setActivos([...activos, creado])
    }
  }
  const eliminar = async (id) => {
    await eliminarActivo(id)
    setActivos(activos.filter((a) => a.id !== id))
  }
  const salir = () => { cerrarSesion(); setUsuario(null) }

  // Sin sesión: solo se puede ver la portada y el login
  if (!usuario) {
    return (
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login onLogin={setUsuario} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  const seccion =
    pathname === '/' ? 'dashboard'
    : pathname === '/equipos' ? 'equipos'
    : pathname === '/equipos/nuevo' ? 'equipos / nuevo'
    : pathname.endsWith('/editar') ? 'equipos / editar'
    : 'equipos / detalle'
  const f = new Date().toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const fecha = f.charAt(0).toUpperCase() + f.slice(1)

  return (
    <div className="shell">
      <aside className="side">
        <div className="side-logo">
          <span className="logo-ico"><Icono n="cpu" size={22} /></span>
          <div><b>Inventario TI</b><small>asset control · v4</small></div>
        </div>

        <nav className="side-nav">
          <span className="side-label">Principal</span>
          <NavLink to="/" end><Icono n="grid" />Dashboard</NavLink>
          <NavLink to="/equipos" className={({ isActive }) => (isActive && pathname !== '/equipos/nuevo' ? 'active' : '')}>
            <Icono n="server" />Equipos
          </NavLink>
          <NavLink to="/equipos/nuevo"><Icono n="plus" />Nuevo equipo</NavLink>
        </nav>

        <div className="side-user">
          <div className="su-fila">
            <span className="avatar">{usuario.nombre.charAt(0).toUpperCase()}</span>
            <div className="su-datos"><b>{usuario.nombre}</b><span>{usuario.rol}</span></div>
          </div>
          <button className="btn sec" onClick={salir}><Icono n="logout" size={16} />Salir</button>
        </div>
      </aside>

      <div className="contenido">
        <div className="topbar">
          <div className="crumbs">inventario-ti / <b>{seccion}</b></div>
          <div className="top-der">
            <span className="fecha"><Icono n="calendar" size={15} />{fecha}</span>
            <span className="rol-chip">{usuario.rol}</span>
          </div>
        </div>
        <main>
          {cargando && <p>Cargando equipos...</p>}
          {error && <p className="error">{error}</p>}
          {!cargando && !error && (
            <div className="pagina" key={pathname}>
            <Routes>
              <Route path="/" element={<Dashboard activos={activos} usuario={usuario} />} />
              <Route path="/equipos" element={<Lista activos={activos} />} />
              <Route path="/equipos/nuevo" element={<Formulario activos={activos} guardar={guardar} />} />
              <Route path="/equipos/:id" element={<Detalle activos={activos} eliminar={eliminar} rol={usuario.rol} />} />
              <Route path="/equipos/:id/editar" element={<Formulario activos={activos} guardar={guardar} />} />
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="*" element={<p>Página no encontrada.</p>} />
            </Routes>
            </div>
          )}
        </main>
        <footer className="pie">© 2026 Inventario TI · Sistema de control de activos tecnológicos</footer>
      </div>
    </div>
  )
}
