// ===============================
// CURRENCY.JS
// API: fawazahmed0 (gratis, sin key, sin CORS)
// URL: https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{from}.json
// Respuesta: { "date": "...", "usd": { "cop": 4200, "eur": 0.92, ... } }
// ===============================

const MONEDAS_BASE = ["USD", "COP", "EUR", "GBP", "JPY", "BRL", "CAD"];

const NOMBRES_MONEDA = {
    USD: "USD — Dólar estadounidense",
    COP: "COP — Peso colombiano",
    EUR: "EUR — Euro",
    GBP: "GBP — Libra esterlina",
    JPY: "JPY — Yen japonés",
    BRL: "BRL — Real brasileño",
    CAD: "CAD — Dólar canadiense"
};


// ===============================
// CONVERTIR MONEDA
// ===============================

async function convertCurrency(amount, from, to) {

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
        alert("Ingresa una cantidad válida mayor que 0.");
        return null;
    }
    if (!from || !to) {
        alert("Selecciona ambas monedas.");
        return null;
    }
    if (from === to) {
        return {
            resultado: Number(amount).toLocaleString("es-CO", { minimumFractionDigits: 2 }),
            moneda: to
        };
    }

    try {
        const fromLower = from.toLowerCase();
        const toLower   = to.toLowerCase();

        // Fallback URL si jsdelivr falla
        const urls = [
            `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromLower}.json`,
            `https://latest.currency-api.pages.dev/v1/currencies/${fromLower}.json`
        ];

        let data = null;
        for (const url of urls) {
            try {
                const res = await fetch(url);
                if (res.ok) {
                    data = await res.json();
                    break;
                }
            } catch (_) { /* intenta el siguiente */ }
        }

        if (!data) throw new Error("No se pudo conectar con el servicio de cambio.");

        const rates = data[fromLower];
        if (!rates || rates[toLower] === undefined) {
            throw new Error(`Par ${from}/${to} no disponible.`);
        }

        const tasa      = rates[toLower];
        const resultado = Number(amount) * tasa;

        return {
            resultado: resultado.toLocaleString("es-CO", {
                minimumFractionDigits: 2,
                maximumFractionDigits: to === "JPY" ? 0 : 4
            }),
            moneda: to,
            tasa:   tasa.toLocaleString("es-CO", { minimumFractionDigits: 4, maximumFractionDigits: 6 })
        };

    } catch (error) {
        console.error("Error en conversión:", error);
        alert("No se pudo realizar la conversión: " + error.message);
        return null;
    }
}


// ===============================
// CARGAR MONEDAS EN EL SELECTOR
// ===============================

function loadCurrencies(countryCurrency) {
    const select = document.getElementById("moneyTo");
    select.innerHTML = "";

    const currencies = MONEDAS_BASE.includes(countryCurrency)
        ? MONEDAS_BASE
        : [...MONEDAS_BASE, countryCurrency];

    currencies.forEach(currency => {
        const option = document.createElement("option");
        option.value       = currency;
        option.textContent = NOMBRES_MONEDA[currency] || currency;
        select.appendChild(option);
    });
}
