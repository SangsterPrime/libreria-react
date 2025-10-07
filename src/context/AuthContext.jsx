import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

// eslint-disable-next-line react/prop-types
export function AuthProvider({ children }) {
  // Usuarios registrados (persistidos) y usuario actual
  const [users, setUsers] = useState(() => {
    const raw = localStorage.getItem('auth:users')
    return raw ? JSON.parse(raw) : []
  })
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('auth:user')
    return raw ? JSON.parse(raw) : null
  })

  useEffect(() => {
    // persistir usuario activo
    if (user) localStorage.setItem('auth:user', JSON.stringify(user))
    else localStorage.removeItem('auth:user')
  }, [user])

  useEffect(() => {
    // persistir lista de usuarios
    localStorage.setItem('auth:users', JSON.stringify(users))
  }, [users])

  const register = ({ nombre, email, password, tipoUsuario }) => {
    // validaciones básicas
    if (!nombre || nombre.length < 3) throw new Error('El nombre debe tener al menos 3 caracteres')
    if (!email || !email.includes('@')) throw new Error('Correo inválido')
    if (!password || password.length < 4 || password.length > 10) throw new Error('La contraseña debe tener entre 4 y 10 caracteres')
    if (users.some(u => u.email === email)) throw new Error('El correo ya está registrado')
    const nuevo = { nombre, email, password, tipoUsuario: tipoUsuario || 'cliente' }
    setUsers(prev => [...prev, nuevo])
    // opcional: iniciar sesión automáticamente
    setUser({ name: nombre, email, tipoUsuario: nuevo.tipoUsuario })
  }

  const login = (email, password) => {
    // búsqueda en el “repositorio” local
    const u = users.find(u => u.email === email && u.password === password)
    if (!u) throw new Error('Correo o contraseña inválidos')
    setUser({ name: u.nombre, email: u.email, tipoUsuario: u.tipoUsuario })
  }
  const logout = () => setUser(null)

  const value = useMemo(() => ({ user, users, register, login, logout }), [user, users])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}
