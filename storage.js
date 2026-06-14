// ===============================
// STORAGE.JS — LOCALSTORAGE
// ===============================
// ✅ Sin errores detectados en este archivo.
//    Las funciones están correctamente definidas
//    y exportadas como globals para app.js.
// ===============================


// ===============================
// USUARIO
// ===============================
console.log("STORAGE CARGADO");
function saveUser(user) {
    localStorage.setItem("travelUser", JSON.stringify(user));
}

function getUser() {
    return JSON.parse(localStorage.getItem("travelUser")) || null;
}


// ===============================
// FAVORITOS — PAÍSES
// ===============================

function saveFavoriteCountry(country) {
    let favorites = getFavoriteCountries();
    const exists = favorites.some(item => item.nombre === country.nombre);
    if (!exists) {
        favorites.push(country);
        localStorage.setItem("favoriteCountries", JSON.stringify(favorites));
    }
}

function getFavoriteCountries() {
    return JSON.parse(localStorage.getItem("favoriteCountries")) || [];
}

function removeFavoriteCountry(name) {
    let favorites = getFavoriteCountries().filter(item => item.nombre !== name);
    localStorage.setItem("favoriteCountries", JSON.stringify(favorites));
}


// ===============================
// FAVORITOS — ATRACCIONES
// ===============================

function saveFavoritePlace(place) {
    let places = getFavoritePlaces();
    const exists = places.some(item => item.nombre === place.nombre);
    if (!exists) {
        places.push(place);
        localStorage.setItem("favoritePlaces", JSON.stringify(places));
    }
}

function getFavoritePlaces() {
    return JSON.parse(localStorage.getItem("favoritePlaces")) || [];
}

function removeFavoritePlace(name) {
    let places = getFavoritePlaces().filter(item => item.nombre !== name);
    localStorage.setItem("favoritePlaces", JSON.stringify(places));
}


// ===============================
// HISTORIAL
// ===============================

function saveHistory(countryName) {
    let history = getHistory();
    const date = new Date();
    history.push({
        pais:  countryName,
        fecha: date.toLocaleDateString("es-CO"),
        hora:  date.toLocaleTimeString("es-CO")
    });
    localStorage.setItem("history", JSON.stringify(history));
}

function getHistory() {
    return JSON.parse(localStorage.getItem("history")) || [];
}


// ===============================
// TEMA OSCURO
// ===============================

function saveTheme(theme) {
    localStorage.setItem("theme", theme);
}

function getTheme() {
    return localStorage.getItem("theme") || "light";
}
