import React, { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NavbarHeader = () => {
    const [abierto, setAbierto] = useState(false);
    const boton = useRef(null);

    function cerrarConEscape(evento) {
    if (evento.key === "Escape" && abierto) {
      setAbierto(false);
      boton.current.focus();
    }
  }

  return <>
    <header>
      <nav aria-label="Principal" onKeyDown={cerrarConEscape}>
        <Link to="/" className="logoN" onClick={() => setAbierto(false)}>
          <h1>
            <span className="logo">▲</span> <strong>NATURAVIA</strong>
          </h1>
        </Link>
        <button
          ref={boton}
          className="boton-menu"
          type="button"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto(!abierto)}
        >
          <span />
          <span />
          <span />
        </button>
        <div
          id="menu-principal"
          className={abierto ? "menu abierto" : "menu"}
          onClick={() => setAbierto(false)}
        >
          <div className="navtex">
            <NavLink className="solo-movil" to="/">
              Inicio
            </NavLink>
            <NavLink to="/destinos">Destino</NavLink>
            <NavLink to="/experiencias">Testimonios</NavLink>
            <NavLink className="solo-movil" to="/nosotros">
              Quiénes somos
            </NavLink>
            <NavLink className="solo-movil" to="/contacto">
              Contacto
            </NavLink>
          </div>
          <div className="navheader">
            <NavLink to="/asesores" className="navtex2">
              Planificá tu viaje
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  </>
}

export { NavbarHeader }