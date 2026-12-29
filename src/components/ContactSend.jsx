import { useState } from "react"

const contactForm = {
    nombre: "",
    correo:"",
    telefono: "",
    mensaje: "",
    ofertas: false,
}

const ContactSend = () => {
    const [dateForm, setDateForm] = useState(contactForm)
    const [sendingForm, setSendingForm] = useState(false)
    const [saveContac, setSaveContac] = useState(() => {
        const save = localStorage.getItem("Consultas")
        return save ? JSON.parse(save) : []
    })
    const refreshEvent = (event) =>{
        const { name, type, value, checked } = event.target
        const valueType = type === "checkbox" ? checked : value
        setDateForm({...dateForm, [name]: valueType })
        setSendingForm(false)
        console.log("Cambio", name, value)
    }
    const send = (event) => {
        event.preventDefault()
        const newContact = [...saveContac, dateForm]
        localStorage.setItem(
            "Consultas",
            JSON.stringify(newContact)
        )
        setSaveContac(newContact)        
        setSendingForm(true)
        console.log("Submit", dateForm )
    }
    const clean = (event) => {
        event.preventDefault()
        setDateForm(contactForm)
        setSendingForm(false)
        console.log("Reset")
    }
    return <>
        <form onSubmit={send} onReset={clean}>
            <div className="form-casillas">
                <label className="campo">Nombre y Apellido 
                    <span className="entrada">
                        <input 
                        type="text"
                        name="nombre"
                        autoComplete="name"
                        value={dateForm.nombre}
                        onChange={refreshEvent}
                        placeholder="Tu nombre y apellido"
                        />                        
                    </span>
                </label>
                <label className="campo">Tu e-mail
                    <span className="entrada"> 
                        <input 
                        type="email"
                        name="correo"
                        autoComplete="email"
                        value={dateForm.correo}
                        onChange={refreshEvent}
                        placeholder="mi-email@ejemplo.com.ar"
                        />
                    </span>
                </label>
                <label className="campo">Teléfono
                    <span className="entrada">
                        <input 
                        type="tel"
                        name="telefono"
                        autoComplete="tel"
                        value={dateForm.telefono}
                        onChange={refreshEvent}
                        placeholder="+54 9 11 1234 5678"
                        />
                    </span>
                </label>
                <label className="campo">Tu mensaje
                    <span className="entrada">
                        <textarea 
                        name="mensaje"
                        value={dateForm.mensaje}
                        onChange={refreshEvent}
                        placeholder="Contanos qué destino te gustaría conocer y cuándo querés viajar."
                        rows= "4"
                        />
                    </span>
                </label>
                <div className="send">
                    <label className="ofertas">
                        <input 
                        type="checkbox"
                        name="ofertas"
                        checked={dateForm.ofertas}
                        onChange={refreshEvent}
                        />
                        Quiero recibir ofertas de viajes
                    </label>
                    <div className="acciones">
                        <button type="reset">Limpiar</button>
                        <button type="submit">Enviar</button>
                    </div>
                </div>
            </div>
            {sendingForm && (
                <p role="status">Su mensaje a sido enviado, en brevedad nos pondermos en contacto.</p>
            )}
        </form>
    </>
}
export { ContactSend }
