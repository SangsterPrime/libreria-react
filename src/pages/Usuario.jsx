import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Usuario() {
  const { register, login } = useAuth()

  // Registro
  const [nombre, setNombre] = useState('')
  const [emailReg, setEmailReg] = useState('')
  const [tipoUsuario, setTipoUsuario] = useState('cliente')
  const [passReg, setPassReg] = useState('')
  const [passReg2, setPassReg2] = useState('')

  // Login
  const [emailLog, setEmailLog] = useState('')
  const [passLog, setPassLog] = useState('')

  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  const onRegister = (e) => {
    e.preventDefault()
    setErr(''); setMsg('')
    if (passReg !== passReg2) { setErr('Las contraseñas no coinciden'); return }
    try {
      register({ nombre, email: emailReg, password: passReg, tipoUsuario })
      setMsg('Usuario registrado e ingresado exitosamente')
      setNombre(''); setEmailReg(''); setTipoUsuario('cliente'); setPassReg(''); setPassReg2('')
    } catch (e) {
      setErr(e.message)
    }
  }

  const onLogin = (e) => {
    e.preventDefault()
    setErr(''); setMsg('')
    try {
      login(emailLog, passLog)
      setMsg('Inicio de sesión exitoso')
      setEmailLog(''); setPassLog('')
    } catch (e) {
      setErr(e.message)
    }
  }

  return (
  <main id="contenido">
      <h2 className="mb-3">Cuenta</h2>
      <p className="text-muted">Crea tu cuenta o inicia sesión para acceder al carrito y tus compras.</p>
      <div className="row g-4">
        <div className="col-12 col-lg-6">
          <section className="card p-3 h-100">
            <h3 className="mb-3">Registrarse</h3>
            <form onSubmit={onRegister} className="vstack gap-2" noValidate>
              <label className="form-label" htmlFor="regNombre">Nombre</label>
              <input id="regNombre" className="form-control" placeholder="Juan Pérez" value={nombre} onChange={(e)=>setNombre(e.target.value)} required minLength={3} autoComplete="name" />
              <label className="form-label" htmlFor="regEmail">Correo Electrónico</label>
              <input id="regEmail" className="form-control" type="email" placeholder="tu@correo.com" value={emailReg} onChange={(e)=>setEmailReg(e.target.value)} required autoComplete="email" />
              <label className="form-label" htmlFor="regTipo">Tipo de usuario</label>
              <select id="regTipo" className="form-select" value={tipoUsuario} onChange={(e)=>setTipoUsuario(e.target.value)}>
                <option value="cliente">Cliente</option>
                <option value="admin">Administrador</option>
              </select>
              <label className="form-label" htmlFor="regPass">Contraseña</label>
              <input id="regPass" className="form-control" type="password" placeholder="••••" value={passReg} onChange={(e)=>setPassReg(e.target.value)} required minLength={4} maxLength={10} autoComplete="new-password" />
              <label className="form-label" htmlFor="regPass2">Confirmar Contraseña</label>
              <input id="regPass2" className="form-control" type="password" placeholder="••••" value={passReg2} onChange={(e)=>setPassReg2(e.target.value)} required minLength={4} maxLength={10} autoComplete="new-password" />
              <button className="btn btn-success mt-2" type="submit">Registrarse</button>
            </form>
          </section>
        </div>
        <div className="col-12 col-lg-6">
          <section className="card p-3 h-100">
            <h3 className="mb-3">Iniciar sesión</h3>
            <form onSubmit={onLogin} className="vstack gap-2" noValidate>
              <label className="form-label" htmlFor="logEmail">Correo Electrónico</label>
              <input id="logEmail" className="form-control" type="email" placeholder="tu@correo.com" value={emailLog} onChange={(e)=>setEmailLog(e.target.value)} required autoComplete="email" />
              <label className="form-label" htmlFor="logPass">Contraseña</label>
              <input id="logPass" className="form-control" type="password" placeholder="••••" value={passLog} onChange={(e)=>setPassLog(e.target.value)} required autoComplete="current-password" />
              <button className="btn btn-primary mt-2" type="submit">Entrar</button>
            </form>
          </section>
        </div>
      </div>
      {(msg || err) && (
        <output className={`alert mt-3 ${err ? 'alert-danger' : 'alert-success'}`} aria-live="polite">{err || msg}</output>
      )}
    </main>
  )
}
