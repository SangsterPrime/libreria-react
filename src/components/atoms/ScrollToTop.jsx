import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    // Desplaza al tope en cada cambio de ruta sin animación para evitar "saltos"
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
