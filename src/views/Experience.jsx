const Experience = () => {
    return <>
        <main>
      <section id="experiencias">
        <div className="experiencias-text">
          <h1 className="experiencias-h1">
            Experiencias inolvidables con 
            <strong className="logo">NATURAVIA</strong>
          </h1>
          <h2 className="experiencias-h2">
            Historias que inspiran nuevas aventuras
          </h2>
          <a className="atajo" href="#historias">
            Leer testimonios ↓
          </a>
          <div className="lectura experiencias-p1">
            <p>
              Cada viaje tiene una historia que contar y cada destino deja
              recuerdos únicos. En <strong className="logo">NATURAVIA</strong> 
              creemos que las mejores recomendaciones vienen de quienes ya
              vivieron la experiencia de descubrir lugares extraordinarios.
            </p>
            <p>
              Desde la imponente fuerza de las Cataratas del Iguazú hasta los
              increíbles colores de las montañas de Jujuy y los majestuosos
              glaciares de la Patagonia, nuestros viajeros encuentran paisajes
              que superan sus expectativas.
            </p>
            <p>
              Te invitamos a conocer cuatro historias de viajeros que
              disfrutaron de algunos de los destinos más espectaculares de
              Argentina. Sus experiencias reflejan la emoción de explorar nuevos
              lugares, conectarse con la naturaleza y compartir momentos
              especiales.
            </p>
          </div>
          <p className="experiencias-p2">
            <strong>
              Porque los mejores viajes no solo se cuentan, también se recuerdan
              para siempre.
            </strong>
          </p>
        </div>
        <div className="experiencias-cliente" id="historias" tabIndex={-1}>
          <h2 className="experiencias-cliente-h2">
            Conocé las experiencias de nuestros clientes
          </h2>
          <div className="experiencia-cuadro-general">
            <article className="experiencias-cliente-1">
              <div className="clientes-text">
                <div>
                  <img
                    src="/assets/img/Mariana y Pablo viajero 1.jpg"
                    alt="foto de Mariana y Pablo"
                    className="experiencias-cliente-pic"
                  />
                  <h3>MISIONES, ARGENTINA</h3>
                  <h4>Mariana y Pablo — Cataratas del Iguazú</h4>
                </div>
                <p className="clientes-text-p">
                  "Visitar las Cataratas del Iguazú fue una experiencia que
                  jamás olvidaremos. Escuchar la fuerza del agua y contemplar la
                  Garganta del Diablo nos dejó sin palabras. Disfrutamos cada
                  recorrido y descubrimos paisajes impresionantes rodeados de
                  naturaleza. Sin dudas, uno de los viajes más emocionantes que
                  hicimos juntos."
                </p>
              </div>
            </article>
            <article className="experiencias-cliente-2">
              <div className="clientes-text">
                <div>
                  <img
                    src="/assets/img/Valentina Rodríguez viajero 2.jpg"
                    alt="foto de Valentina"
                    className="experiencias-cliente-pic"
                  />
                  <h3>JUJUY, ARGENTINA</h3>
                  <h4>Valentina Rodríguez — Cerro de los Siete Colores</h4>
                </div>
                <p>
                  "Siempre soñé con conocer Purmamarca y sus montañas de
                  colores. Ver el Cerro de los Siete Colores en persona fue
                  increíble. Cada tonalidad del paisaje parecía una pintura
                  natural. Además, disfruté de la gastronomía regional, las
                  artesanías y la tranquilidad del pueblo. Un destino que
                  recomiendo a todos los amantes de la naturaleza."
                </p>
              </div>
            </article>
            <article className="experiencias-cliente-cuadro">
              <div className="clientes-text">
                <div>
                  <img
                    src="/assets/img/Ricardo Fernández viajero 3.jpg"
                    alt="foto de Ricardo"
                    className="experiencias-cliente-pic"
                  />
                  <h3>SANTA CRUZ, ARGENTINA</h3>
                  <h4>Ricardo Fernández — Glaciar Perito Moreno</h4>
                </div>
                <p>
                  "Conocer el Glaciar Perito Moreno fue cumplir uno de mis
                  grandes sueños. La inmensidad del hielo, sus tonos azules y
                  los sonidos de los desprendimientos hicieron que cada momento
                  fuera especial. Caminar por las pasarelas y observar este
                  gigante natural fue una experiencia única que volvería a
                  repetir."
                </p>
              </div>
            </article>
            <article className="experiencias-cliente-4">
              <div className="clientes-text">
                <div>
                  <img
                    src="/assets/img/Camila y Sofía viajero 4.jpg"
                    alt="foto de Camila y Sofía"
                    className="experiencias-cliente-pic"
                  />
                  <h3>MISIONES, ARGENTINA</h3>
                  <h4>Camila y Sofía — Aventura en Iguazú</h4>
                </div>
                <p>
                  "Nuestro viaje a Iguazú fue una aventura maravillosa.
                  Recorrimos senderos rodeados de selva, observamos animales y
                  disfrutamos de vistas espectaculares de las cataratas. Cada
                  rincón nos sorprendió y nos permitió conectar con la
                  naturaleza. Fue una escapada perfecta para compartir momentos
                  inolvidables entre amigas."
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
    </>
}
export { Experience }