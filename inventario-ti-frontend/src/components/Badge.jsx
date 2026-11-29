export default function Badge({ estado }) {
  const clase = 'badge ' + estado.replace(/\s/g, '-')
  return <span className={clase}>{estado}</span>
}
