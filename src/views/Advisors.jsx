const Advisors = () => {
    return <>
        <main>
      <section id="asesores">
        <h2>Nuestros agentes</h2>
        <p className="asesores-p">
          No pierdas tu tiempo y consulta todo lo que necesitas saber con
          nuestros agentes especializados, preparados para ayudarte a elegir
          paquetes turísticos adaptados a tus gustos y presupuesto.
        </p>
        <div className="perfil-asesores">
          <article className="asesor">
            <img
              src="/assets/img/martin.png"
              alt="foto de martin"
              className="picasesor"
            />
            <div className="asersor-sombra">
              <h3 className="asesor-h3">
                Martín González — Especialista en aventuras
              </h3>
              <p className="asesor-p">
                "Descubrí montañas, senderos y destinos naturales con paquetes
                diseñados para quienes buscan emoción, aventura y experiencias
                al aire libre."
              </p>
            </div>
          </article>
          <article className="asesor">
            <img
              src="/assets/img/lucia.png"
              alt="foto de lucia"
              className="picasesor"
            />
            <div className="asersor-sombra">
              <h3 className="asesor-h3">
                Lucía Fernández — Especialista en playas
              </h3>
              <p className="asesor-p">
                "Encontrá las mejores playas y escapadas paradisíacas con
                paquetes ideales para descansar, disfrutar del sol y vivir
                vacaciones inolvidables."
              </p>
            </div>
          </article>
          <article className="asesor">
            <img
              src="/assets/img/diego.png"
              alt="foto de diego"
              className="picasesor"
            />
            <div className="asersor-sombra">
              <h3 className="asesor-h3">
                Diego Ramírez — Especialista en turismo cultural
              </h3>
              <p className="asesor-p">
                "Explorá ciudades históricas, tradiciones y lugares emblemáticos
                con paquetes que combinan cultura, gastronomía y experiencias
                únicas en cada destino."
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
    </>
}
export { Advisors }