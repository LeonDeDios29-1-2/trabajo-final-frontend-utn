import {Link} from "react-router-dom"
import React from "react"

const Home = () =>{
    return <><main>
      <h2 className="h2index">
        EXPLORÁ SIN LÍMITES <span className="logo">────</span>
      </h2>
      <section id="sectionIndex">
        <div className="text1">
          <div>
            <h3>
              La naturaleza también es <span className="hogar">tu hogar.</span>
            </h3>
            <p className="texto">
              Descubrí paisajes increíbles, viví experiencias únicas y conectá
              con lugares que te van a inspirar. Explorá todos nuestros destinos
              increíbles y encontrá el viaje perfecto para disfrutar de paisajes
              únicos y momentos inolvidables.
            </p>
            <p className="subtexto">
              <strong>NATURAVIA</strong> — Tu próxima aventura comienza aquí
            </p>
          </div>
          <div className="botones">
            <Link to="/destinos" className="boton1">
              Explorá destinos →
            </Link>
            <Link to="/experiencias" className="boton2">
              Ver experiencias ↗
            </Link>
          </div>
        </div>
        <div className="text2">
          <h3>¿Por qué elegirnos?</h3>
          <div className="lectura">
            <p>
              En <strong>NATURAVIA</strong> nuestro objetivo es ayudarte a
              encontrar el viaje ideal, ofreciéndote una amplia variedad de
              destinos turísticos que se adaptan a tus gustos, intereses y
              presupuesto. Desde playas paradisíacas y montañas imponentes hasta
              ciudades llenas de historia y cultura, queremos que cada aventura
              sea única.
            </p>{" "}
            <p>
              Entendemos que cada viajero tiene expectativas diferentes. Por
              eso, contamos con agentes especializados que te acompañan en la
              elección de paquetes turísticos, brindándote información clara,
              atención personalizada y opciones para disfrutar al máximo de tus
              vacaciones.
            </p>{" "}
            <p>
              Nos esforzamos para aforcerte unas experiencias que combinen
              aventura, descanso, naturaleza y cultura, permitiéndote explorar
              el mundo de una manera cómoda y organizada.
            </p>{" "}
            <p>
              Ya sea que estés planeando una escapada de fin de semana, unas
              vacaciones familiares o el viaje que siempre soñaste, en{" "}
              <strong>NATURAVIA</strong> encontrarás inspiración y asesoramiento
              para hacerlo realidad.
            </p>
          </div>
        </div>
      </section>
    </main></>
}

export { Home }