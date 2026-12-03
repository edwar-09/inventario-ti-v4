export default function PageHeader({ ruta, titulo, subtitulo, children }) {
  return (
    <div className="ph">
      <div>
        <span className="ph-ruta">{'// ' + ruta}</span>
        <h2>{titulo}</h2>
        {subtitulo && <p>{subtitulo}</p>}
      </div>
      {children && <div className="ph-acciones">{children}</div>}
    </div>
  )
}
