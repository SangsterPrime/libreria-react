import { useCart } from '../context/CartContext.jsx'

export default function Carrito() {
  const { items, remove, clear } = useCart()

  return (
    <main>
      <h2>Carrito</h2>
      {items.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {items.map((i) => (
              <li key={i.id} className="list-group-item d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <img src={i.imagen} alt={i.titulo} width={48} height={64} style={{objectFit:'cover'}} />
                  <div>
                    <div className="fw-semibold">{i.titulo}</div>
                    <div className="text-muted small">{i.autor}</div>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span className="badge bg-primary">x{i.qty}</span>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => remove(i.id)}>Eliminar</button>
                </div>
              </li>
            ))}
          </ul>
          <button className="btn btn-outline-secondary" onClick={clear}>Vaciar carrito</button>
        </>
      )}
    </main>
  )
}
