import { useEffect, useState } from 'react'
import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { obtenerActivos, crearActivo, actualizarActivo, eliminarActivo, cerrarSesion, usuarioGuardado } from './api.js'
import Inicio from './pages/Inicio.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Lista from './pages/Lista.jsx'
import Formulario from './pages/Formulario.jsx'
import Detalle from './pages/Detalle.jsx'

export default function App() {
  const [usuario, setUsuario] = useState(usuarioGuardado())
  const [activos, setActivos] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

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

  // Sin sesión: solo se puede ver el login
  if (!usuario) {
    return (
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login onLogin={setUsuario} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  return (
    <>
      <header>
        <h1>🖥️ Inventario TI</h1>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/equipos">Equipos</NavLink>
          <NavLink to="/equipos/nuevo">+ Nuevo</NavLink>
          <span className="user">{usuario.nombre} ({usuario.rol})</span>
          <button className="btn sec" onClick={salir}>Salir</button>
        </nav>
      </header>
      <main>
        {cargando && <p>Cargando equipos...</p>}
        {error && <p className="error">{error}</p>}
        {!cargando && !error && (
          <Routes>
            <Route path="/" element={<Dashboard activos={activos} usuario={usuario} />} />
            <Route path="/equipos" element={<Lista activos={activos} />} />
            <Route path="/equipos/nuevo" element={<Formulario activos={activos} guardar={guardar} />} />
            <Route path="/equipos/:id" element={<Detalle activos={activos} eliminar={eliminar} rol={usuario.rol} />} />
            <Route path="/equipos/:id/editar" element={<Formulario activos={activos} guardar={guardar} />} />
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="*" element={<p>Página no encontrada.</p>} />
          </Routes>
        )}
      </main>
      <footer>© 2026 Inventario TI · Sistema de control de activos tecnológicos</footer>
    </>
  )
}
