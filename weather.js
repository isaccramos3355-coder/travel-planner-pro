// ===============================
// WEATHER.JS — API OPEN-METEO (gratuita, sin key)
// ===============================
// ✅ Sin errores lógicos. Se agrega manejo
//    de códigos WMO intermedios no listados
//    usando búsqueda del código más cercano.
// ===============================

const weatherCodes = {
    0:  "☀️ Cielo despejado",
    1:  "🌤️ Principalmente despejado",
    2:  "⛅ Parcialmente nublado",
    3:  "☁️ Nublado",
    45: "🌫️ Niebla",
    48: "🌫️ Niebla con escarcha",
    51: "🌦️ Llovizna ligera",
    53: "🌦️ Llovizna moderada",
    55: "🌧️ Llovizna intensa",
    61: "🌧️ Lluvia ligera",
    63: "🌧️ Lluvia moderada",
    65: "🌧️ Lluvia intensa",
    71: "❄️ Nieve ligera",
    73: "❄️ Nieve moderada",
    75: "❄️ Nieve intensa",
    80: "🌦️ Lluvias ocasionales",
    81: "🌧️ Lluvias moderadas",
    82: "⛈️ Lluvias fuertes",
    95: "⛈️ Tormenta eléctrica",
    96: "⛈️ Tormenta con granizo",
    99: "⛈️ Tormenta severa con granizo"
};

// ✅ Función auxiliar: busca el código más cercano
//    para WMO codes no listados explícitamente
function getWeatherDescription(code) {
    if (weatherCodes[code]) return weatherCodes[code];
    const keys = Object.keys(weatherCodes).map(Number).sort((a, b) => a - b);
    const closest = keys.reduce((prev, curr) =>
        Math.abs(curr - code) < Math.abs(prev - code) ? curr : prev
    );
    return weatherCodes[closest] || "🌎 Estado no disponible";
}


// ===============================
// CONSULTAR CLIMA
// ===============================

async function getWeather(lat, lon) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast` +
            `?latitude=${lat}&longitude=${lon}` +
            `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
            `&timezone=auto`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        const current = data.current;

        return {
            temperatura: current.temperature_2m + " °C",
            humedad:     current.relative_humidity_2m + "%",
            viento:      current.wind_speed_10m + " km/h",
            estado:      getWeatherDescription(current.weather_code)
        };

    } catch (error) {
        console.error("Error obteniendo clima:", error);
        return null;
    }
}
