import { useEffect, useState } from 'react'

// Número que "sube" desde 0 hasta su valor (animación al cargar)
export default function Contador({ valor, dur = 800 }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(valor); return }
    let raf, ini
    const paso = (t) => {
      if (ini === undefined) ini = t
      const p = Math.min(1, (t - ini) / dur)
      setN(Math.round(valor * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(paso)
    }
    raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
  }, [valor, dur])
  return <>{n}</>
}
