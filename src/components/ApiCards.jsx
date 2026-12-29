import { ApiWhater } from "./ApiWhater"
const ApiCard = ({
  imagen,
  titulo,
  ubicacion,
  descripcion,
  latitud,
  longitud,
})=> {
    return <>
      <article className="galeria-cuadro">
      <img src={imagen} alt={titulo} className="galeria-pics" />
      <div className="galeria-cuadro-texto">
        <h3>{titulo}</h3>
        <h4>{ubicacion}</h4>
        <p>{descripcion}</p>
      </div>
      <ApiWhater latitud={latitud} longitud={longitud} />
    </article>
    </>
}
export { ApiCard }
