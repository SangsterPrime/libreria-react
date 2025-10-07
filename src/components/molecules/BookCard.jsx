// eslint-disable-next-line react/prop-types
export default function BookCard({ imagen, titulo, autor, onAdd }) {
  const onImgError = (e) => {
    if (e.currentTarget.dataset.fallback) return
    e.currentTarget.dataset.fallback = '1'
    e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="480" height="640"><rect width="100%" height="100%" fill="%23e9ecef"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%236c757d">Sin%20imagen</text></svg>'
  }
  return (
    <div className="card h-100">
      <img
        src={imagen}
        onError={onImgError}
        className="card-img-top"
        alt={titulo}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{titulo}</h5>
        <p className="card-text text-muted">{autor}</p>
        {onAdd && (
          <button className="btn btn-sm btn-success mt-auto" onClick={onAdd}>
            Agregar al carrito
          </button>
        )}
      </div>
    </div>
  )
}
