import { PlacesData } from "../data/PlacesData"
import { Gallery } from "../components/Gallery"
const Places = () => {
    return <>
        <main>
      <section id="galeria">
        <h2 className="galaria-h2">
          Descubrí paisajes de <strong>Argentina</strong> que enamoran
        </h2>
        <h3 className="galeria-h3">
          La naturaleza tiene un destino esperando por vos
        </h3>
        <div className="lectura galeria-p">
          <p>
            <strong>Argentina</strong> está lleno de lugares extraordinarios que
            merecen ser descubiertos. En{" "}
            <strong className="logo">NATURAVIA</strong> queremos acercarte a
            esos paisajes que sorprenden por su belleza, diversidad y capacidad
            de despertar tus emociones.
          </p>{" "}
          <p>
            Imaginá contemplar el amanecer entre montañas majestuosas, caminar
            por playas hermosas arenas de la Patagonia o recorrer senderos monte
            de Misiones, ríos y saltos que te enamora.
          </p>{" "}
          <p>
            Cada destino ofrece una experiencia diferente. Las montañas invitan
            a la aventura y al contacto con la naturaleza; las playas son
            ideales para descansar y desconectarse de la rutina; mientras que
            los paisajes naturales y las ciudades históricas permiten conocer
            nuevas culturas y tradiciones.
          </p>{" "}
          <p>
            Nuestra selección de destinos está pensada para diferentes estilos
            de viajeros. Tanto si buscás tranquilidad como si preferís
            actividades al aire libre, exploraciones y nuevas experiencias,
            queremos ayudarte a encontrar ese lugar especial.
          </p>{" "}
          <p>
            A través de nuestros paquetes turísticos podrás conocer distintas
            opciones y elegir la aventura que mejor se adapte a tus
            expectativas. Porque viajar no significa solamente llegar a un
            lugar, sino disfrutar del camino, descubrir nuevas perspectivas y
            regresar con recuerdos inolvidables.
          </p>
        </div>
        <h3 className="galeria-h3">
          Explorá nuestros destinos y dejate sorprender por todo lo que el
          Argentina tiene para ofrecerte.
        </h3>
        <p className="galeria-p">
          Estos paisajes son los lugares más hermosos que tiene{" "}
          <strong>Argentina</strong>. Desde montañas imponentes hasta playas
          paradisíacas, conocé destinos naturales que combinan aventura,
          tranquilidad y belleza en cada rincón del mundo.
        </p>
      <Gallery PlacesData={PlacesData} />
      </section>
    </main>
    </>
}
export { Places }