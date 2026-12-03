export const ESTADOS = ['Disponible', 'Asignado', 'En reparación', 'De baja']
export const TIPOS = ['Laptop', 'PC de escritorio', 'Monitor', 'Impresora', 'Teléfono', 'Tablet', 'Router/Switch', 'Servidor', 'Otro']

// Colores de cada estado (gráfica de dona)
export const COLOR_ESTADO = { 'Disponible': '#16a34a', 'Asignado': '#2563eb', 'En reparación': '#d97706', 'De baja': '#dc2626' }

// Nombre del ícono (ver components/Icono.jsx) para cada tipo de equipo
const NOMBRES = {
  'Laptop': 'laptop', 'PC de escritorio': 'desktop', 'Monitor': 'monitor', 'Impresora': 'printer',
  'Teléfono': 'phone', 'Tablet': 'tablet', 'Router/Switch': 'network', 'Servidor': 'server', 'Otro': 'box'
}
export const nombreIcono = (tipo) => NOMBRES[tipo] || 'box'
