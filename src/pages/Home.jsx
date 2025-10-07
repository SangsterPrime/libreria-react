import { useMemo, useState } from 'react'
import { LIBROS } from '../data/libros.js'
import SearchBar from '../components/molecules/SearchBar.jsx'
import BookCard from '../components/molecules/BookCard.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Home() {
  const [q, setQ] = useState('')
  const { add } = useCart()
  const resultados = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return []
    return LIBROS.filter(l =>
      l.titulo.toLowerCase().includes(t) || l.autor.toLowerCase().includes(t)
    )
  }, [q])

  const onSearch = () => {}

  return (
    <section className="buscador">
      <h1>Bienvenido a Tu Librería</h1>
      <SearchBar value={q} onChange={(e) => setQ(e.target.value)} onSearch={onSearch} />
      <p>Regístrate y busca tus historias favoritas</p>

      <section className="resultadoBusqueda mt-3">
        <output id="resultadoBusqueda" aria-live="polite">
          {q && resultados.length === 0 && <p>No hay resultados para "{q}"</p>}
          <div className="row g-3">
            {resultados.map(l => (
              <div key={l.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <BookCard imagen={l.imagen} titulo={l.titulo} autor={l.autor} onAdd={() => add(l)} />
              </div>
            ))}
          </div>
        </output>
      </section>
    </section>
  )
}
