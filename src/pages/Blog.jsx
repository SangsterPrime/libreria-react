import { useMemo, useState } from 'react'
import { CATEGORIAS, POSTS } from '../data/posts.js'
import Hero from '../components/templates/Hero.jsx'

export default function Blog() {
  const [cat, setCat] = useState('Todos')
  const [q, setQ] = useState('')

  const filtrados = useMemo(() => {
    const texto = q.trim().toLowerCase()
    return POSTS.filter(p =>
      (cat === 'Todos' || p.categoria === cat) &&
      (!texto || p.titulo.toLowerCase().includes(texto) || p.resumen.toLowerCase().includes(texto))
    )
  }, [cat, q])

  return (
    <main>
      <Hero title="Blog" subtitle="Novedades, guías y recomendaciones del mundo de los libros." />
      <div className="row g-2 align-items-center mb-3">
        <div className="col-auto">
          <select className="form-select" value={cat} onChange={(e) => setCat(e.target.value)}>
            {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-auto">
          <input className="form-control" placeholder="Buscar..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>
      <div className="row g-3">
        {filtrados.map(p => (
          <div key={p.id} className="col-12 col-md-6 col-lg-4">
            <article className="card h-100 card-hover">
              {p.imagen && <img src={p.imagen} className="card-img-top object-cover" alt={p.titulo} />}
              <div className="card-body">
                <span className="badge text-bg-primary mb-2">{p.categoria}</span>
                <div className="text-muted small">{new Date(p.fecha).toLocaleDateString()}</div>
                <h5 className="card-title mt-1">{p.titulo}</h5>
                <p className="card-text">{p.resumen}</p>
              </div>
            </article>
          </div>
        ))}
        {filtrados.length === 0 && <p>No hay resultados.</p>}
      </div>
    </main>
  )
}
