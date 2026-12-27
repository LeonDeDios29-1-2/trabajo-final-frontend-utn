import { Outlet } from "react-router-dom"
import { NavbarHeader } from "./NavbarHeader"
import { Footer } from "./Footer"

const Layout = () => {
    return <>
    <NavbarHeader />
    <Outlet />
    <Footer />
    </>
}
export { Layout }
// Intente usa la forma de poner <Header> y <Footer> de la manera que explicó en las clases y no quedaba muy bien, use consejos de Codex para crear esta estructura