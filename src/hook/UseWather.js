import { useEffect, useState } from "react"

const UseWhater = (latitud, longitud) => {
    const [datos, setDatos] = useState(null)
    const [error, setError] = useState(false)
    const [intento, setIntento] = useState(0)
    useEffect(() => {
        const controlador = new AbortController()
        const limite = setTimeout(() => controlador.abort(), 12000)
        let activo = true
        async function consultar() {
            setDatos(null)
            setError(false)
            const parametros = new URLSearchParams({
                latitude: latitud,
                longitude: longitud,
                current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
                daily: "weather_code,temperature_2m_max,temperature_2m_min",
                timezone: "America/Argentina/Buenos_Aires",
                forecast_days: 7
            })

            try {
                const respuesta = await fetch("https://api.open-meteo.com/v1/forecast?" + parametros,{
                    signal: controlador.signal,
                })
                if (!respuesta.ok) throw new Error("Consulta fallida")
                const clima = await respuesta.json()
                const { current, daily } = clima
                if (!Number.isFinite(current?.temperature_2m) || daily?.time?.length !== 7 || ![daily.      weather_code, daily.temperature_2m_min, daily.temperature_2m_max].every((lista) => Array.isArray(lista) && lista.length === 7)) {
                throw new Error("Datos incompletos")}
                if (activo) setDatos(clima)} 
                catch {if (activo) setError(true)} 
                finally {clearTimeout(limite)}
        }
        consultar()
        return () => {
            activo = false
            clearTimeout(limite)
            controlador.abort()
        }
    }, [latitud, longitud, intento])
    const reintentar = () => {
        setIntento((anterior) => anterior + 1)
    }
    return {datos, error, reintentar}
}
export {UseWhater}

