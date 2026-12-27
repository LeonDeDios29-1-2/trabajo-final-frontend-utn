import { Link } from "react-router-dom"
const Footer = () => {
    return <>
        <footer>
      <div className="logofooter">
        <img src="/assets/img/footer logo.png" alt="Logo Naturavia" />
      </div>
      <div className="redes">
        <h3>Nuestras Redes</h3>
        <div>
          <a href="/emulacion-de-redes/INSTAGRAM.html" target="_blank">
            <img
              src="/assets/img/Naturavia_Instagram.png"
              alt="imgagen red social de INSTAGRAM"
            />
            <span className="ocultar-texto">Instagram</span>
          </a>
          <a href="/emulacion-de-redes/FACEBOOK.html" target="_blank">
            <img
              src="/assets/img/Naturavia_Facebook.png"
              alt="imgagen red social de FACEBOOK"
            />
            <span className="ocultar-texto">Facebook</span>
          </a>
          <a href="/emulacion-de-redes/X.html" target="_blank">
            <img
              src="/assets/img/Naturavia_X.png"
              alt="imgagen red social de X"
            />
            <span className="ocultar-texto">X</span>
          </a>
        </div>
      </div>
      <div className="accesosdirectos">
        <h3>Accesos Directos</h3>
        <Link to="/nosotros">Quienes Somos</Link>
        <Link to="/contacto">Contactanos</Link>
        <Link to="/experiencias">Nuestros Clientes</Link>
        <Link to="/asesores">Nuestros Asesores</Link>
      </div>
    </footer>    
    </>
}

export { Footer }