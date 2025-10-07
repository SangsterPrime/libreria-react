import { NOSOTROS } from '../data/nosotros.js'
import Hero from '../components/templates/Hero.jsx'

export default function Nosotros() {
  const { portada, mision, vision, valores, equipo } = NOSOTROS
  return (
    <main>
      <Hero image={portada} title="Nosotros" subtitle="Historias que conectan con personas desde 2010." />

      <div className="row g-3">
        <section className="col-12 col-lg-6">
          <div className="card h-100">
            <div className="card-body">
              <h3 className="card-title">Misión</h3>
              <p className="card-text">{mision}</p>
            </div>
          </div>
        </section>
        <section className="col-12 col-lg-6">
          <div className="card h-100">
            <div className="card-body">
              <h3 className="card-title">Visión</h3>
              <p className="card-text">{vision}</p>
            </div>
          </div>
        </section>
        <section className="col-12">
          <div className="card">
            <div className="card-body">
              <h3 className="card-title">Valores</h3>
              <ul className="mb-0">
                {valores.map((v) => <li key={v}>{v}</li>)}
              </ul>
            </div>
          </div>
        </section>
        <section className="col-12">
          <div className="card">
            <div className="card-body">
              <h3 className="card-title">Nuestro equipo</h3>
              <div className="row g-3">
                {equipo.map((p) => (
                  <div key={p.nombre} className="col-12 col-md-4">
                    <div className="card h-100 text-center">
                      <div className="card-body">
                        <h5 className="card-title">{p.nombre}</h5>
                        <p className="card-text text-muted">{p.rol}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
