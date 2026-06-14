// ===============================
// COUNTRIES.JS — BASE DE DATOS LOCAL
// ===============================


const countries = [
    {
        nombre:    "Colombia",
        bandera:   "🇨🇴",
        capital:   "Bogotá",
        poblacion: "52 millones",
        region:    "América",
        subregion: "América del Sur",
        moneda:    "COP",
        idioma:    "Español",
        lat:  4.7110,
        lon: -74.0721
    },
    {
        nombre:    "Francia",
        bandera:   "🇫🇷",
        capital:   "París",
        poblacion: "68 millones",
        region:    "Europa",
        subregion: "Europa Occidental",
        moneda:    "EUR",
        idioma:    "Francés",
        lat:  48.8566,
        lon:   2.3522
    },
    {
        nombre:    "Japón",
        bandera:   "🇯🇵",
        capital:   "Tokio",
        poblacion: "125 millones",
        region:    "Asia",
        subregion: "Asia Oriental",
        moneda:    "JPY",
        idioma:    "Japonés",
        lat:  35.6762,
        lon: 139.6503
    },
    {
        nombre:    "Canadá",
        bandera:   "🇨🇦",
        capital:   "Ottawa",
        poblacion: "40 millones",
        region:    "América",
        subregion: "América del Norte",
        moneda:    "CAD",
        idioma:    "Inglés / Francés",
        lat:  45.4215,
        lon: -75.6972
    },
    {
        nombre:    "Brasil",
        bandera:   "🇧🇷",
        capital:   "Brasilia",
        poblacion: "216 millones",
        region:    "América",
        subregion: "América del Sur",
        moneda:    "BRL",
        idioma:    "Portugués",
        lat: -15.7939,
        lon: -47.8828
    },
    {
        nombre:    "España",
        bandera:   "🇪🇸",
        capital:   "Madrid",
        poblacion: "48 millones",
        region:    "Europa",
        subregion: "Europa del Sur",
        moneda:    "EUR",
        idioma:    "Español",
        lat:  40.4168,
        lon:  -3.7038
    },
    {
        nombre:    "Italia",
        bandera:   "🇮🇹",
        capital:   "Roma",
        poblacion: "59 millones",
        region:    "Europa",
        subregion: "Europa del Sur",
        moneda:    "EUR",
        idioma:    "Italiano",
        lat:  41.9028,
        lon:  12.4964
    }
];


// ===============================
// BUSCAR PAÍS
// ===============================
// ✅ CORRECCIÓN #5: Normalización de acentos.
//    "japon" === "japón" tras eliminar diacríticos.

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function searchCountry(name) {
    const busqueda = normalizarTexto(name);
    return countries.find(country =>
        normalizarTexto(country.nombre) === busqueda
    );
}

function getCountries() {
    return countries;
}
