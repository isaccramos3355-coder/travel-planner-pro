// ===============================
// APP.JS — CONTROLADOR PRINCIPAL
// ===============================
// CORRECCIONES APLICADAS:
//
// #9  onclick con JSON.stringify usaba comillas simples
//     como wrapper — se rompe si el valor contiene
//     apóstrofos. Solución: data-index + array temporal.
//
// #10 renderHistory llamaba history.reverse() que MUTA
//     el array original. Cada llamada lo invertía de nuevo.
//     Solución: [...history].reverse() (copia).
//
// #11 currencyResult mostraba saltos de línea y espacios
//     extra por la indentación del template literal.
//     Solución: string en una sola línea.
//
// #12 loadTheme no actualizaba el texto del botón.
//
// #13 Formulario de registro no se ocultaba al cargar
//     si ya había usuario guardado.
//
// #14 renderFavorites no mostraba botón para eliminar.
//     Se añade botón "Eliminar" en favoritos.
// ===============================


// ===============================
// LOADER
// ===============================

const loader = document.getElementById("loader");

function showLoader() {
    loader.classList.remove("hidden");
}

function hideLoader() {
    loader.classList.add("hidden");
}


// ===============================
// REFERENCIAS A ELEMENTOS DEL DOM
// ===============================

const searchBtn          = document.getElementById("searchBtn");
const countryInput       = document.getElementById("countryInput");
const countryContainer   = document.getElementById("countryContainer");
const weatherContainer   = document.getElementById("weatherContainer");
const tourismContainer   = document.getElementById("tourismContainer");
const favoritesContainer = document.getElementById("favoritesContainer");
const historyContainer   = document.getElementById("historyContainer");
const themeBtn           = document.getElementById("themeBtn");
const userForm           = document.getElementById("userForm");
const welcomeMessage     = document.getElementById("welcomeMessage");


// ===============================
// REGISTRO Y CARGA DE USUARIO
// ===============================
console.log("APP CARGADO");
function loadUser() {
    const user = getUser();

    if (user) {

        const nombre = user.nombre || user.name;

        welcomeMessage.textContent =
            `¡Bienvenido nuevamente, ${nombre}! 👋`;

        document.getElementById("dashboardUser").textContent =
            nombre;

        document.getElementById("registerSection").style.display = "none";
    }
}
userForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const user = {
        nombre: document.getElementById("userName").value.trim(),
        correo: document.getElementById("userEmail").value.trim(),
        pais:   document.getElementById("userCountry").value.trim()
    };

    saveUser(user);
    loadUser();
    alert(`¡Registro exitoso! Bienvenido, ${user.nombre} 🎉`);
    userForm.reset();
    document.getElementById("registerSection").style.display = "none";
});


// ===============================
// BÚSQUEDA DE PAÍS
// ===============================

searchBtn.addEventListener("click", searchDestination);

// Permitir buscar también presionando Enter en el input
countryInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") searchDestination();
});

async function searchDestination() {
    const countryName = countryInput.value.trim();

    if (!countryName) {
        alert("Por favor ingresa el nombre de un país.");
        return;
    }

    showLoader();

    const country = searchCountry(countryName);

    if (!country) {
        hideLoader();
        alert(`País "${countryName}" no encontrado.\nPaíses disponibles: Colombia, Francia, Japón, Canadá, Brasil, España, Italia`);
        return;
    }

    renderCountry(country);
    saveHistory(country.nombre);
    renderHistory();
    updateDashboard();

    const weather = await getWeather(country.lat, country.lon);
    renderWeather(weather);

    renderAttractions(country.nombre);
    loadCurrencies(country.moneda);

    hideLoader();

    // Scroll suave hacia los resultados
    countryContainer.scrollIntoView({ behavior: "smooth", block: "start" });
}


// ===============================
// RENDERIZAR PAÍS
// ===============================

function renderCountry(country) {
    // ✅ CORRECCIÓN #9: Guardar country en variable global
    //    temporal para evitar el problema de JSON.stringify
    //    dentro de onclick con comillas simples
    window._currentCountry = country;

    countryContainer.innerHTML = `
        <div class="card">
            <h2 style="font-size:3rem">${country.bandera}</h2>
            <h3>${country.nombre}</h3>
            <p><b>Capital:</b> ${country.capital}</p>
            <p><b>Población:</b> ${country.poblacion}</p>
            <p><b>Región:</b> ${country.region}</p>
            <p><b>Subregión:</b> ${country.subregion}</p>
            <p><b>Moneda:</b> ${country.moneda}</p>
            <p><b>Idioma:</b> ${country.idioma}</p>
            <button onclick="favoriteCountry(window._currentCountry)">⭐ Añadir a favoritos</button>
        </div>
    `;
}


// ===============================
// RENDERIZAR CLIMA
// ===============================

function renderWeather(weather) {
    if (!weather) {
        weatherContainer.innerHTML = `
            <div class="card">
                <p>⚠️ No se pudo cargar el clima. Verifica tu conexión a internet.</p>
            </div>`;
        return;
    }

    weatherContainer.innerHTML = `
        <div class="card">
            <h3>${weather.estado}</h3>
            <p>🌡️ Temperatura: <b>${weather.temperatura}</b></p>
            <p>💧 Humedad: <b>${weather.humedad}</b></p>
            <p>🌬️ Viento: <b>${weather.viento}</b></p>
        </div>
    `;
}


// ===============================
// RENDERIZAR ATRACCIONES
// ===============================

// ✅ CORRECCIÓN #9: Usamos array temporal indexado
//    en vez de JSON.stringify en el onclick
let _currentPlaces = [];

function renderAttractions(countryName) {
    _currentPlaces = getAttractions(countryName);
    tourismContainer.innerHTML = "";

    if (_currentPlaces.length === 0) {
        tourismContainer.innerHTML = `<p>No hay atracciones disponibles para este país.</p>`;
        return;
    }

    _currentPlaces.forEach((place, index) => {
        tourismContainer.innerHTML += `
            <div class="card">
                <img src="${place.imagen}" alt="${place.nombre}" loading="lazy">
                <h3>${place.nombre}</h3>
                <p><b>${place.categoria}</b></p>
                <p>${place.descripcion}</p>
                <button onclick="favoritePlace(${index})">❤️ Guardar en favoritos</button>
            </div>
        `;
    });
}

// ✅ CORRECCIÓN #9: Recibe índice, obtiene objeto del array temporal
function favoritePlace(index) {
    const place = _currentPlaces[index];
    if (!place) return;
    saveFavoritePlace(place);
    renderFavorites();
    updateDashboard();
    alert(`"${place.nombre}" guardado en favoritos ❤️`);
}


// ===============================
// FAVORITOS
// ===============================

function favoriteCountry(country) {
    saveFavoriteCountry(country);
    renderFavorites();
    updateDashboard();
    alert(`"${country.nombre}" añadido a favoritos ⭐`);
}

function renderFavorites() {
    const countries = getFavoriteCountries();
    const places    = getFavoritePlaces();

    favoritesContainer.innerHTML = "";

    if (countries.length === 0 && places.length === 0) {
        favoritesContainer.innerHTML = `<p style="padding:10px;color:#888">Aún no tienes favoritos guardados.</p>`;
        return;
    }

    countries.forEach(country => {
        favoritesContainer.innerHTML += `
            <div class="card">
                <h3 style="font-size:2rem">${country.bandera}</h3>
                <p><b>${country.nombre}</b></p>
                <p style="color:#888;font-size:13px">${country.capital} · ${country.region}</p>
                <button style="background:#e53e3e;margin-top:8px"
                    onclick="eliminarPaisFavorito('${country.nombre}')">
                    🗑️ Eliminar
                </button>
            </div>
        `;
    });

    places.forEach(place => {
        favoritesContainer.innerHTML += `
            <div class="card">
                <h3>${place.nombre}</h3>
                <p><b>${place.categoria}</b></p>
                <p style="color:#888;font-size:13px">${place.descripcion}</p>
                <button style="background:#e53e3e;margin-top:8px"
                    onclick="eliminarAtraccionFavorita('${place.nombre.replace(/'/g, "\\'")}')">
                    🗑️ Eliminar
                </button>
            </div>
        `;
    });
}

function eliminarPaisFavorito(nombre) {
    removeFavoriteCountry(nombre);
    renderFavorites();
    updateDashboard();
}

function eliminarAtraccionFavorita(nombre) {
    removeFavoritePlace(nombre);
    renderFavorites();
    updateDashboard();
}


// ===============================
// HISTORIAL
// ===============================

function renderHistory() {
    const history = getHistory();
    historyContainer.innerHTML = "";

    if (history.length === 0) {
        historyContainer.innerHTML = `<li style="color:#888;padding:10px">Sin consultas registradas.</li>`;
        return;
    }

    // ✅ CORRECCIÓN #10: [...history].reverse() — copia el array,
    //    NO muta el original (history.reverse() lo invertía cada vez)
    [...history].reverse().forEach(item => {
        historyContainer.innerHTML += `
            <li>
                <span>🌎 <b>${item.pais}</b></span>
                <span style="color:#888;font-size:13px"> — ${item.fecha} a las ${item.hora}</span>
            </li>
        `;
    });
}


// ===============================
// CONVERSOR DE MONEDA
// ===============================

document.getElementById("convertBtn").addEventListener("click", async () => {
    const amount = document.getElementById("moneyAmount").value;
    const from   = document.getElementById("moneyFrom").value;
    const to     = document.getElementById("moneyTo").value;

    const resultEl = document.getElementById("currencyResult");
    resultEl.textContent = "Convirtiendo...";

    const result = await convertCurrency(amount, from, to);

    if (result) {
        const amountFmt = Number(amount).toLocaleString("es-CO");
        resultEl.textContent = `${amountFmt} ${from} = ${result.resultado} ${result.moneda}`;
        if (result.tasa) {
            resultEl.textContent += ` (tasa: 1 ${from} = ${result.tasa} ${result.moneda})`;
        }
    } else {
        resultEl.textContent = "Resultado: —";
    }
});


// ===============================
// MODO OSCURO
// ===============================

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    saveTheme(isDark ? "dark" : "light");

    // ✅ CORRECCIÓN #12: Actualiza texto del botón al cambiar tema
    themeBtn.textContent = isDark ? "☀️ Modo claro" : "🌙 Modo oscuro";
});

function loadTheme() {
    const theme = getTheme();
    if (theme === "dark") {
        document.body.classList.add("dark");
        // ✅ CORRECCIÓN #12: Actualiza texto al cargar si tema es dark
        themeBtn.textContent = "☀️ Modo claro";
    }
}


// ===============================
// DASHBOARD
// ===============================

function updateDashboard() {
    document.getElementById("countriesCount").textContent = getHistory().length;
    document.getElementById("favoritesCount").textContent = getFavoriteCountries().length;
    document.getElementById("placesCount").textContent    = getFavoritePlaces().length;
}
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("travelUser");
    localStorage.removeItem("history");
    localStorage.removeItem("favoriteCountries");
    localStorage.removeItem("favoritePlaces");

    location.reload();

});

// ===============================
// INICIALIZACIÓN
// ===============================

loadUser();
loadTheme();
renderHistory();
renderFavorites();
updateDashboard();
