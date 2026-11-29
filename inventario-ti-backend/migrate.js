// Crea las tablas ejecutando schema.sql en la base configurada (local o en la nube).
import 'dotenv/config'
import fs from 'node:fs'
import mysql from 'mysql2/promise'
import { opciones } from './db.js'

// Se quitan CREATE DATABASE y USE: en la nube la base ya viene creada.
const sql = fs.readFileSync(new URL('./schema.sql', import.meta.url), 'utf-8')
  .split('\n').filter((l) => !/^\s*(CREATE DATABASE|USE)\b/i.test(l)).join('\n')

const conn = await mysql.createConnection({ ...opciones, multipleStatements: true })
await conn.query(sql)
console.log('Tablas creadas (o ya existían).')
await conn.end()
