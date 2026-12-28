import { useRef, useState } from "react";

const password = "naturavia.cliente"
const registrations = "naturavia.usuario"
// Con ayuda de Codex
const Login = () => {
    const windowsLogin = useRef(null)
    const [registration, setregistration] = useState(false)
    const [client, setClient] = useState(() => sessionStorage.getItem(password))
   
    const open = (make) => {
        setregistration(make)
        windowsLogin.current.showModal()
    }
    const loging = (event) => {
        event.preventDefault()
        const email = event.currentTarget.elements.correo.value.trim()

        if (registration) {
            const newUsers = JSON.parse(localStorage.getItem(registrations) || "[]")
            newUsers.push({ email, fecha: new Date().toISOString() })
            localStorage.setItem(registrations, JSON.stringify(newUsers))
        }
        sessionStorage.setItem(password, email)
        setClient(email)
        windowsLogin.current.close()
    }
    const outLogin = () => {
        sessionStorage.removeItem(password)
        setClient(null)
    }
    const reLogin = () => {
        const oldUser = localStorage.getItem(registrations) || "[]"
        const file = new Blob([oldUser], { type: "application/json" })
        const link = document.createElement("a")
        link.href = URL.createObjectURL(file)
        link.download = "usuarios.json"
        link.click()
        setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    }
    // Con ayuda de codex
    return <>
    {client ? (
        <div className="sesion">
          <span>{client}</span>
          <button className="navtex2" onClick={outLogin}>
            Cerrar sesión
          </button>
        </div>
      ) : (
        <div className="acceso-clientes">
          <button className="navtex2" onClick={() => open(true)}>
            Crear cuenta
          </button>
          <button className="navtex2" onClick={() => open(false)}>
            Login
          </button>
        </div>
      )}
      <dialog
        ref={windowsLogin}
        className="login"
        aria-labelledby="titulo-login"
        onClose={(e) => e.currentTarget.querySelector("form").reset()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <form onSubmit={loging}>
          <h2 id="titulo-login">
            {registration ? "Crear cuenta" : "Login de clientes"}
          </h2>
          <p>Acceso de demostración. Usá datos de prueba.</p>
          <label htmlFor="correo-cliente">Correo electrónico</label>
          <input
            id="correo-cliente"
            name="correo"
            type="email"
            required
            placeholder="cliente@ejemplo.com"
            autoComplete="off"
          />
          <label htmlFor="clave-cliente">Contraseña</label>
          <input
            id="clave-cliente"
            name="contrasena"
            type="password"
            required
            placeholder="Contraseña de prueba"
            autoComplete="off"
          />
          <div className="acciones">
            <button type="button" onClick={() => windowsLogin.current.close()}>
              Cancelar
            </button>
            <button type="submit">
              {registration ? "Crear cuenta" : "Ingresar"}
            </button>
          </div>
        </form>
      </dialog>   
    </>
}
export { Login }