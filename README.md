# Sistema de Inventario y Control de Activos TI

Aplicación web para registrar y controlar equipos tecnológicos (laptops, PC, impresoras, monitores, etc.): estado, responsable, área y fecha de compra. Incluye login con roles.

## Arquitectura
```
Navegador ──► Frontend (React + Vite) ──fetch + JWT──► Backend (Node + Express) ──► MySQL
```
| Capa | Tecnología | Carpeta |
|---|---|---|
| Frontend | React 18, React Router, Vite | `inventario-ti-frontend` |
| Backend | Node.js, Express, JWT, bcryptjs, mysql2 | `inventario-ti-backend` |
| Base de datos | MySQL / MariaDB | `inventario-ti-backend/schema.sql` |

## Funciones
- Dashboard con contadores por estado y últimos equipos.
- Listado con búsqueda y filtro por estado; detalle, alta y edición de equipos.
- Login con contraseñas cifradas (bcrypt) y sesión con token JWT (8 horas).
- Roles: **admin** (todo, incluido eliminar) y **tecnico** (ver, crear y editar).

## API REST
Todas las rutas de `/api/activos` exigen la cabecera `Authorization: Bearer <token>`.

| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| POST | `/api/auth/login` | público | Devuelve token y datos del usuario |
| GET | `/api/activos` | admin, tecnico | Lista de equipos |
| GET | `/api/activos/:id` | admin, tecnico | Un equipo |
| POST | `/api/activos` | admin, tecnico | Crear equipo |
| PUT | `/api/activos/:id` | admin, tecnico | Editar equipo |
| DELETE | `/api/activos/:id` | admin | Eliminar equipo |

## Modelo de datos
- `activos`: id, codigo (único), tipo, marca, modelo, serie, estado (Disponible, Asignado, En reparación, De baja), responsable, area, fecha_compra, observaciones, creado.
- `usuarios`: id, nombre, email (único), password_hash, rol (admin, tecnico), creado.

## Seguridad
- Contraseñas con hash bcrypt; nunca se guardan en texto plano.
- Consultas SQL parametrizadas (prevención de inyección SQL).
- Validación de datos en el servidor y CORS limitado al frontend (`FRONTEND_URL`).
- Secretos solo en variables de entorno; `.env` está en `.gitignore`.

## Variables de entorno
**Backend** (ver `.env.example`): `PORT`, `JWT_SECRET`, `FRONTEND_URL`, `DATABASE_URL` (o `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`), `DB_SSL`, `ADMIN_PASSWORD`, `TECNICO_PASSWORD`.
**Frontend**: `VITE_API_URL` (por ejemplo `https://mi-api.up.railway.app/api`).

## Ejecución local
1. Encender MySQL (XAMPP) e importar `inventario-ti-backend/schema.sql`.
2. Backend: `cd inventario-ti-backend`, copiar `.env.example` a `.env`, luego `npm install`, `npm run seed`, `npm start` (puerto 3001).
3. Frontend: `cd inventario-ti-frontend`, `npm install`, `npm run dev` (puerto 5173).

Usuarios de prueba (cámbialos en producción con `ADMIN_PASSWORD` y `TECNICO_PASSWORD`):
`admin@inventario.com` / `Admin123!` y `tecnico@inventario.com` / `Tecnico123!`.

## Despliegue
1. Subir el repositorio a GitHub (sin `.env` ni `node_modules`).
2. Base de datos MySQL en la nube; crear tablas y usuarios con `npm run setup` (usa `DATABASE_URL`).
3. Backend en un hosting Node (raíz `inventario-ti-backend`, comando `npm start`) con sus variables de entorno.
4. Frontend en Vercel o Netlify (raíz `inventario-ti-frontend`, comando `npm run build`, salida `dist`) con `VITE_API_URL`.
5. Actualizar `FRONTEND_URL` del backend con la dirección del frontend. HTTPS lo proveen los hostings.

## Limitaciones y mejoras posibles
Historial de asignaciones, gestión de usuarios desde la interfaz, códigos QR, alertas de garantía y límite de intentos de login.
