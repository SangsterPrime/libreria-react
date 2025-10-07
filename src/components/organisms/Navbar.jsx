import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { totalQty } = useCart()
  return (
    <nav className="menu d-flex gap-3 align-items-center">
      <div className="d-flex gap-3">
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/libros">Libros</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/nosotros">Nosotros</NavLink>
        <NavLink to="/carrito">Carrito {totalQty > 0 && <span className="badge bg-success">{totalQty}</span>}</NavLink>
        {!user && <NavLink to="/usuario" id="loginButton">Iniciar Sesión</NavLink>}
      </div>
      {user && (
        <div id="perfilUsuario" className="perfilUsuario ms-auto d-flex align-items-center gap-2">
          <span id="nombreUsuario">{user.name}</span>
          <button className="btn btn-sm btn-outline-secondary" onClick={logout}>Cerrar sesión</button>
        </div>
      )}
    </nav>
  )
}
