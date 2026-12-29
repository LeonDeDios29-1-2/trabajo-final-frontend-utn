import { ApiCard } from "./ApiCards"
const Gallery = ({places}) => {
    const columnas = [places.slice(0, 2), places.slice(2)]
    return <>
        <div className="galeria-cuadros" id="paisajes" tabIndex={-1}>
            {columnas.map((columna, indice) => (
                <div key={indice}>
                    {columna.map((place) => (
                        <ApiCard
                            key={place.titulo}
                            latitud={place.latitud}
                            longitud={place.longitud}
                            imagen={place.imagen}
                            titulo={place.titulo}
                            ubicacion={place.ubicacion}
                            descripcion={place.descripcion}
                        />
                    ))}
                </div>
            ))}
        </div>
    </>
}
export { Gallery }