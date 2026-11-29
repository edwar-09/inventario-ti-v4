import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { login } from '../api.js'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  useEffect(() => { document.title = 'Iniciar sesión | Inventario TI' }, [])

  const enviar = async (e) => {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      onLogin(await login(email, password))
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="auth">
      <section className="auth-hero fondo-hero">
        <h1>🖥️ Inventario TI</h1>
        <p>Controla y da seguimiento a los equipos tecnológicos de tu organización.</p>
        <ul>
          <li>Registro completo de cada equipo</li>
          <li>Estados y responsables al día</li>
          <li>Acceso seguro por roles</li>
        </ul>
        <Link to="/">← Volver al inicio</Link>
      </section>

      <form className="login" onSubmit={enviar}>
        <h2>Bienvenido</h2>
        <p>Inicia sesión para continuar</p>
        {error && <p className="error">{error}</p>}
        <label>Correo<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Contraseña<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        <button className="btn" type="submit" disabled={enviando}>{enviando ? 'Entrando...' : 'Entrar'}</button>
      </form>
    </div>
  )
}
