import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import { db } from './db.js'
import { firmar, requerirLogin, requerirRol } from './auth.js'

if (!process.env.JWT_SECRET) {
  console.error('Falta JWT_SECRET en el archivo .env')
  process.exit(1)
}

const app = express()
const PORT = process.env.PORT || 3001
const ESTADOS = ['Disponible', 'Asignado', 'En reparación', 'De baja']

// CORS: acepta cualquier puerto local en desarrollo y, en producción, solo FRONTEND_URL
app.use(cors({
  origin: (o, cb) => {
    const local = !o || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(o)
    cb(null, local || o === process.env.FRONTEND_URL)
  }
}))
app.use(express.json())

// Atrapa errores de funciones async y los manda al manejador de errores
const ah = (fn) => (req, res, next) => fn(req, res, next).catch(next)

// Convierte una fila de MySQL al formato que usa el frontend
const aActivo = (r) => ({
  id: r.id, codigo: r.codigo, tipo: r.tipo, marca: r.marca ?? '', modelo: r.modelo ?? '',
  serie: r.serie ?? '', estado: r.estado, responsable: r.responsable ?? '', area: r.area ?? '',
  fechaCompra: r.fecha_compra ?? '', observaciones: r.observaciones ?? ''
})

const CAMPOS = ['codigo', 'tipo', 'marca', 'modelo', 'serie', 'estado', 'responsable', 'area', 'fechaCompra', 'observaciones']
function validar(body) {
  const d = {}
  for (const c of CAMPOS) d[c] = String(body[c] ?? '').trim()
  if (!d.codigo) return { error: 'El código es obligatorio.' }
  if (!d.tipo) return { error: 'El tipo es obligatorio.' }
  if (!ESTADOS.includes(d.estado)) return { error: 'Estado no válido.' }
  if (d.fechaCompra && !/^\d{4}-\d{2}-\d{2}$/.test(d.fechaCompra)) return { error: 'Fecha no válida.' }
  return { d }
}
const valores = (d) => [d.codigo, d.tipo, d.marca, d.modelo, d.serie, d.estado, d.responsable, d.area, d.fechaCompra || null, d.observaciones]

// Ruta de salud: sirve para comprobar que el servidor está vivo
app.get('/', (req, res) => res.json({ ok: true, servicio: 'inventario-ti-api' }))

// ---------- Autenticación ----------
app.post('/api/auth/login', ah(async (req, res) => {
  const email = String(req.body.email ?? '').trim().toLowerCase()
  const password = String(req.body.password ?? '')
  const [filas] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email])
  const u = filas[0]
  const ok = u && (await bcrypt.compare(password, u.password_hash))
  if (!ok) return res.status(401).json({ error: 'Correo o contraseña incorrectos.' })
  res.json({ token: firmar(u), usuario: { id: u.id, nombre: u.nombre, rol: u.rol } })
}))

// ---------- Activos (todas las rutas exigen login) ----------
app.use('/api/activos', requerirLogin)

app.get('/api/activos', ah(async (req, res) => {
  const [filas] = await db.query('SELECT * FROM activos ORDER BY id')
  res.json(filas.map(aActivo))
}))

app.get('/api/activos/:id', ah(async (req, res) => {
  const [filas] = await db.query('SELECT * FROM activos WHERE id = ?', [req.params.id])
  if (!filas[0]) return res.status(404).json({ error: 'Equipo no encontrado.' })
  res.json(aActivo(filas[0]))
}))

const SQL_CAMPOS = 'codigo, tipo, marca, modelo, serie, estado, responsable, area, fecha_compra, observaciones'

app.post('/api/activos', requerirRol('admin', 'tecnico'), ah(async (req, res) => {
  const { d, error } = validar(req.body)
  if (error) return res.status(400).json({ error })
  const [r] = await db.query(`INSERT INTO activos (${SQL_CAMPOS}) VALUES (?,?,?,?,?,?,?,?,?,?)`, valores(d))
  const [filas] = await db.query('SELECT * FROM activos WHERE id = ?', [r.insertId])
  res.status(201).json(aActivo(filas[0]))
}))

app.put('/api/activos/:id', requerirRol('admin', 'tecnico'), ah(async (req, res) => {
  const [existe] = await db.query('SELECT id FROM activos WHERE id = ?', [req.params.id])
  if (!existe[0]) return res.status(404).json({ error: 'Equipo no encontrado.' })
  const { d, error } = validar(req.body)
  if (error) return res.status(400).json({ error })
  await db.query(
    'UPDATE activos SET codigo=?, tipo=?, marca=?, modelo=?, serie=?, estado=?, responsable=?, area=?, fecha_compra=?, observaciones=? WHERE id=?',
    [...valores(d), req.params.id]
  )
  const [filas] = await db.query('SELECT * FROM activos WHERE id = ?', [req.params.id])
  res.json(aActivo(filas[0]))
}))

// Solo el administrador puede eliminar
app.delete('/api/activos/:id', requerirRol('admin'), ah(async (req, res) => {
  const [r] = await db.query('DELETE FROM activos WHERE id = ?', [req.params.id])
  if (r.affectedRows === 0) return res.status(404).json({ error: 'Equipo no encontrado.' })
  res.status(204).end()
}))

// ---------- Manejo de errores ----------
app.use((err, req, res, next) => {
  if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Ya existe un equipo con ese código.' })
  console.error(err)
  res.status(500).json({ error: 'Error interno del servidor.' })
})

app.listen(PORT, () => console.log(`API lista en http://localhost:${PORT}/api/activos`))
