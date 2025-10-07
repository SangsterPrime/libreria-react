import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import Libros from './pages/Libros.jsx'
import Blog from './pages/Blog.jsx'
import Nosotros from './pages/Nosotros.jsx'
import Usuario from './pages/Usuario.jsx'
import Carrito from './pages/Carrito.jsx'
import Navbar from './components/organisms/Navbar.jsx'
import Footer from './components/organisms/Footer.jsx'
import ScrollToTop from './components/atoms/ScrollToTop.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <main className="app-main">
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/libros" element={<Libros />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/usuario" element={<Usuario />} />
            <Route path="/carrito" element={<Carrito />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </>
  )
}
