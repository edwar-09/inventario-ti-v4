// Crea los usuarios iniciales (con contraseña cifrada) y, si la tabla está vacía, equipos de ejemplo.
import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { db } from './db.js'

const usuarios = [
  { nombre: 'Administrador', email: 'admin@inventario.com', password: process.env.ADMIN_PASSWORD || 'Admin123!', rol: 'admin' },
  { nombre: 'Técnico', email: 'tecnico@inventario.com', password: process.env.TECNICO_PASSWORD || 'Tecnico123!', rol: 'tecnico' }
]

for (const u of usuarios) {
  const [existe] = await db.query('SELECT id FROM usuarios WHERE email = ?', [u.email])
  if (existe.length) { console.log('Ya existe:', u.email); continue }
  const hash = await bcrypt.hash(u.password, 10)
  await db.query('INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES (?,?,?,?)', [u.nombre, u.email, hash, u.rol])
  console.log('Usuario creado:', u.email)
}

const [[{ n }]] = await db.query('SELECT COUNT(*) AS n FROM activos')
if (n === 0) {
  const ej = [
    ['TI-0001', 'Laptop', 'Dell', 'Latitude 5420', 'SN12345', 'Asignado', 'Juan Pérez', 'Contabilidad', '2024-03-15', 'Entregada con cargador.'],
    ['TI-0002', 'Impresora', 'HP', 'LaserJet 404', 'SN67890', 'Disponible', '', '', '2023-11-02', ''],
    ['TI-0003', 'Monitor', 'LG', '24MK430H', 'SN24680', 'En reparación', '', 'Soporte', '2022-08-20', 'Pantalla con líneas.'],
    ['TI-0004', 'PC de escritorio', 'Lenovo', 'ThinkCentre M70', 'SN13579', 'Asignado', 'María Quispe', 'Dirección', '2024-01-10', ''],
    ['TI-0005', 'Router/Switch', 'TP-Link', 'TL-SG108', 'SN11223', 'De baja', '', '', '2019-05-05', 'Puertos dañados.']
  ]
  for (const e of ej) {
    await db.query('INSERT INTO activos (codigo,tipo,marca,modelo,serie,estado,responsable,area,fecha_compra,observaciones) VALUES (?,?,?,?,?,?,?,?,?,?)', e)
  }
  console.log('Equipos de ejemplo insertados.')
}
await db.end()
