import { LIBROS } from '../data/libros.js'
import BookCard from '../components/molecules/BookCard.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Libros() {
  const { add } = useCart()
  return (
    <main>
      <h2>Catálogo de Libros</h2>
      <div className="row g-3 mt-2">
        {LIBROS.map(l => (
          <div key={l.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <BookCard imagen={l.imagen} titulo={l.titulo} autor={l.autor} onAdd={() => add(l)} />
          </div>
        ))}
      </div>
    </main>
  )
}
