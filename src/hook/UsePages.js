import { useEffect } from "react"
import { useLocation } from "react-router-dom"

const titulos = {
  "/": "▲ Naturavia | Explorá sin límites",
  "/destinos": "▲ NATURAVIA - Mejores destinos",
  "/experiencias": "▲ NATURAVIA - Experiencias",
  "/asesores": "▲ NATURAVIA - Nuestros Asesores",
  "/nosotros": "▲ Naturavia | Nosotros",
  "/contacto": "▲ NATURAVIA - Contactos",
}
const UsePages = () => {
    const { pathname } = useLocation()
    useEffect(() => {
        document.title = titulos[pathname] || "Naturavia"
        window.scrollTo(0, 0)
    }, [pathname])
}
export { UsePages }