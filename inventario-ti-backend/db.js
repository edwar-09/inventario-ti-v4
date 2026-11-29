import 'dotenv/config'
import mysql from 'mysql2/promise'

// En la nube se usa una sola variable DATABASE_URL (mysql://usuario:clave@host:puerto/base).
// En local se usan DB_HOST, DB_USER, etc. DB_SSL=true activa la conexión cifrada (la piden algunos proveedores).
const conexion = process.env.DATABASE_URL
  ? { uri: process.env.DATABASE_URL }
  : {
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'inventario_ti'
    }

export const opciones = {
  ...conexion,
  ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2', rejectUnauthorized: true } : undefined,
  dateStrings: true
}

export const db = mysql.createPool({ ...opciones, waitForConnections: true, connectionLimit: 10 })
