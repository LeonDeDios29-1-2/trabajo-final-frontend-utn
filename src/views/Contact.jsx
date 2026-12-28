import { ContactSend } from "../components/ContactSend"
const Contact = () => {
    return <>
        <main>
      <section id="contacto" className="contacto2">
        <h2 className="contacto-h2">¡ESCRIBENOS!</h2>
        <a className="atajo" href="#formulario">
          Ir al formulario ↓
        </a>
        <div className="lectura contacto-p">
          <p>
            Si no encontraste la información que buscabas en el Centro de ayuda,
            podrás comunicarte a través de nuestros canales oficiales. En{" "} 
            <strong className="logo">NATURAVIA</strong> sabemos que cada viaje
            comienza con una ilusión y queremos ayudarte a convertirla en
            realidad.
          </p>
          <p>
            Nuestro equipo de agentes turísticos está preparado para asesorarte,
            responder tus consultas y acompañarte en la elección del destino
            perfecto para tus próximas vacaciones.
          </p>
          <p>
            Ya sea que estés buscando una escapada de fin de semana, una
            aventura en plena naturaleza o unas vacaciones inolvidables en
            familia, estamos para ayudarte a encontrar el paquete turístico que
            mejor se adapte a tus gustos y presupuesto.
          </p>
          <p>
            Podés comunicarte con nosotros para conocer nuestros destinos,
            consultar precios, solicitar información sobre paquetes turísticos o
            recibir asesoramiento personalizado.
          </p>
          <p>
            ¡No dejes para mañana el viaje que podés empezar a planificar hoy!
            Completá nuestro formulario de contacto y contanos qué destino te
            gustaría conocer. Y te contestaremos a la brevedad.
          </p>
        </div>
        <div className="formulario" id="formulario" tabIndex={-1}>
          <ContactSend/>
        </div>
      </section>
    </main>
    </>
}
export { Contact }