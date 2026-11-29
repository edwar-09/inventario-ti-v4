import jwt from 'jsonwebtoken'

export const firmar = (u) =>
  jwt.sign({ id: u.id, nombre: u.nombre, rol: u.rol }, process.env.JWT_SECRET, { expiresIn: '8h' })

// Exige un token válido en la cabecera: Authorization: Bearer <token>
export function requerirLogin(req, res, next) {
  const h = req.headers.authorization || ''
  const token = h.startsWith('Bearer ') ? h.slice(7) : null
  if (!token) return res.status(401).json({ error: 'Debes iniciar sesión.' })
  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Sesión inválida o expirada.' })
  }
}

// Exige que el usuario tenga uno de los roles indicados
export const requerirRol = (...roles) => (req, res, next) =>
  roles.includes(req.usuario.rol)
    ? next()
    : res.status(403).json({ error: 'No tienes permiso para esta acción.' })
