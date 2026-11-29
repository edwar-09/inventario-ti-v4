// Dirección de la API. En producción se cambia con la variable VITE_API_URL.
const API = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export const usuarioGuardado = () => {
  try { return JSON.parse(localStorage.getItem('usuario')) } catch { return null }
}
export const cerrarSesion = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('usuario')
}

async function pedir(ruta, opciones = {}) {
  const headers = { 'Content-Type': 'application/json' }
  const token = localStorage.getItem('token')
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(API + ruta, { ...opciones, headers })
  } catch {
    throw new Error('No se pudo conectar con el servidor. ¿Está encendido el backend?')
  }
  const datos = res.status === 204 ? null : await res.json().catch(() => null)

  // Token vencido o inválido: cerramos la sesión
  if (res.status === 401 && ruta !== '/auth/login') {
    cerrarSesion()
    window.dispatchEvent(new Event('sesion-expirada'))
  }
  if (!res.ok) throw new Error(datos?.error || 'Error del servidor.')
  return datos
}

export async function login(email, password) {
  const d = await pedir('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
  localStorage.setItem('token', d.token)
  localStorage.setItem('usuario', JSON.stringify(d.usuario))
  return d.usuario
}

export const obtenerActivos = () => pedir('/activos')
export const crearActivo = (a) => pedir('/activos', { method: 'POST', body: JSON.stringify(a) })
export const actualizarActivo = (a) => pedir(`/activos/${a.id}`, { method: 'PUT', body: JSON.stringify(a) })
export const eliminarActivo = (id) => pedir(`/activos/${id}`, { method: 'DELETE' })
