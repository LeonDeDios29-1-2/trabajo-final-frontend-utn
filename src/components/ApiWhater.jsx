import { UseWhater } from "../hook/UseWather2.js"

const condicion = (codigo) => {
    if (codigo === 0) return "Despejado"
    if (codigo === 1) return "Mayormente despejado"
    if (codigo === 2) return "Parcialmente nublado"
    if (codigo === 3) return "Nublado"
    if ([45, 48].includes(codigo)) return "Niebla"
    if ([51, 53, 55].includes(codigo)) return "Llovizna"
    if ([56, 57, 66, 67].includes(codigo)) return "Precipitación helada"
    if ([61, 63, 65].includes(codigo)) return "Lluvia"
    if ([71, 73, 75, 77, 85, 86].includes(codigo)) return "Nieve"
    if ([80, 81, 82].includes(codigo)) return "Chaparrones"
    if (codigo === 95) return "Tormenta"
    if ([96, 99].includes(codigo)) return "Tormenta con granizo"
    return "Sin información"
}
const medida = (valor, unidad) => {
    return Number.isFinite(valor) ? Math.round(valor) + unidad : "—"
}
const dia = (fecha) => {
    return new Date(fecha + "T12:00").toLocaleDateString("es-AR", {weekday: "short", day: "numeric"})
}
const ApiWhater = ({latitud, longitud}) => {
    const { datos, error, reintentar } = UseWhater(latitud, longitud)
    if (error) {
        return <>
            <div className="clima">
                <p role="status">No se pudo cargar el clima.</p>
                <button type="button" onClick={reintentar}>
                Reintentar
                </button>
            </div>
        </>
    }
    if (!datos)
        return <>
            <p className="clima" role="status">
            Consultando el clima…
            </p>
        </>
    const { current: actual, daily: semana } = datos
    return <>
        <section className="clima" aria-label="Clima del destino">
            <div className="clima-actual">
                <strong>{medida(actual.temperature_2m, " °C")}</strong>
                <span>{condicion(actual.weather_code)}</span>
            </div>
            <div className="clima-detalles">
                <span>Humedad {medida(actual.relative_humidity_2m, " %")}</span>
                <span>Viento {medida(actual.wind_speed_10m, " km/h")}</span>
            </div>
            <details>
                <summary>Pronóstico de 7 días</summary>
                <p>Temperaturas mínimas y máximas en °C</p>
                <ul>
                    {semana.time.map((fecha, i) => (
                    <li key={fecha}>
                        <time dateTime={fecha}>{i === 0 ? "Hoy" : dia(fecha)}</time>
                        <span>{condicion(semana.weather_code[i])}</span>
                        <strong>
                            {medida(semana.temperature_2m_min[i], "°")} /{" "}
                            {medida(semana.temperature_2m_max[i], "°")}
                        </strong>
                    </li>
                    ))}
                </ul>
            </details>
            <small>
                Datos de{" "}
                <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
                Open-Meteo
                </a>
            </small>
        </section>    
    </>
}
export { ApiWhater }