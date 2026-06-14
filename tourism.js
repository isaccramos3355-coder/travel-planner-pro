// ===============================
// TOURISM.JS — ATRACCIONES TURÍSTICAS
// ===============================
// ✅ CORRECCIÓN #6: Archivo completamente reescrito.
//    El original tenía:
//    - Referencia a #attractionsContainer (ID inexistente)
//    - Propiedades en inglés (name/image) incompatibles
//      con lo que app.js esperaba (nombre/imagen/categoria/descripcion)
//    - Modificaba el DOM directamente en vez de retornar datos
//    - Solo tenía 3 países de los 7 disponibles
// ===============================

const attractionsData = {

    "Colombia": [
        {
            nombre:      "Cartagena de Indias",
            imagen:      "https://picsum.photos/seed/cartagena/600/400",
            categoria:   "Ciudad histórica",
            descripcion: "Ciudad amurallada declarada Patrimonio de la Humanidad por la UNESCO."
        },
        {
            nombre:      "Parque Tayrona",
            imagen:      "https://picsum.photos/seed/tayrona/600/400",
            categoria:   "Naturaleza",
            descripcion: "Parque natural con playas paradisíacas y selva tropical en el Caribe."
        },
        {
            nombre:      "Ciudad Perdida",
            imagen:      "https://picsum.photos/seed/ciudadperdida/600/400",
            categoria:   "Arqueología",
            descripcion: "Antigua ciudad indígena Tayrona en la Sierra Nevada de Santa Marta."
        }
    ],

    "Francia": [
        {
            nombre:      "Torre Eiffel",
            imagen:      "https://picsum.photos/seed/eiffel/600/400",
            categoria:   "Monumento",
            descripcion: "Icónica torre de hierro construida en 1889, símbolo de París."
        },
        {
            nombre:      "Museo del Louvre",
            imagen:      "https://picsum.photos/seed/louvre/600/400",
            categoria:   "Museo",
            descripcion: "El museo más visitado del mundo, hogar de la Mona Lisa."
        },
        {
            nombre:      "Palacio de Versalles",
            imagen:      "https://picsum.photos/seed/versalles/600/400",
            categoria:   "Palacio",
            descripcion: "Majestuoso palacio real del siglo XVII con jardines espectaculares."
        }
    ],

    "Japón": [
        {
            nombre:      "Monte Fuji",
            imagen:      "https://picsum.photos/seed/fuji/600/400",
            categoria:   "Naturaleza",
            descripcion: "Volcán sagrado de 3.776 m y símbolo nacional de Japón."
        },
        {
            nombre:      "Templo Senso-ji",
            imagen:      "https://picsum.photos/seed/sensoji/600/400",
            categoria:   "Templo",
            descripcion: "El templo budista más antiguo de Tokio, en el barrio de Asakusa."
        },
        {
            nombre:      "Bosque de Bambú de Arashiyama",
            imagen:      "https://picsum.photos/seed/arashiyama/600/400",
            categoria:   "Naturaleza",
            descripcion: "Impresionante bosque de bambú gigante en las afueras de Kioto."
        }
    ],

    "Canadá": [
        {
            nombre:      "Cataratas del Niágara",
            imagen:      "https://picsum.photos/seed/niagara/600/400",
            categoria:   "Naturaleza",
            descripcion: "Sistema de cascadas más famoso de América del Norte en la frontera con EE.UU."
        },
        {
            nombre:      "Parque Nacional Banff",
            imagen:      "https://picsum.photos/seed/banff/600/400",
            categoria:   "Parque Nacional",
            descripcion: "Espectacular parque en las Rocosas con glaciares y lagos turquesa."
        },
        {
            nombre:      "CN Tower Toronto",
            imagen:      "https://picsum.photos/seed/cntower/600/400",
            categoria:   "Monumento",
            descripcion: "Torre de comunicaciones de 553 m con vistas panorámicas de Toronto."
        }
    ],

    "Brasil": [
        {
            nombre:      "Cristo Redentor",
            imagen:      "https://picsum.photos/seed/cristo/600/400",
            categoria:   "Monumento",
            descripcion: "Estatua colosal en el Cerro Corcovado que domina Río de Janeiro."
        },
        {
            nombre:      "Cataratas de Iguazú",
            imagen:      "https://picsum.photos/seed/iguazu/600/400",
            categoria:   "Naturaleza",
            descripcion: "El sistema de cataratas más ancho del mundo, Patrimonio de la UNESCO."
        },
        {
            nombre:      "Amazonas",
            imagen:      "https://picsum.photos/seed/amazonia/600/400",
            categoria:   "Naturaleza",
            descripcion: "La selva tropical más grande del planeta con biodiversidad única."
        }
    ],

    "España": [
        {
            nombre:      "Sagrada Familia",
            imagen:      "https://picsum.photos/seed/sagrada/600/400",
            categoria:   "Arquitectura",
            descripcion: "Basílica de Gaudí en Barcelona, Patrimonio de la UNESCO, en construcción desde 1882."
        },
        {
            nombre:      "La Alhambra",
            imagen:      "https://picsum.photos/seed/alhambra/600/400",
            categoria:   "Palacio",
            descripcion: "Palacio y fortaleza nazarí en Granada, joya del arte islámico medieval."
        },
        {
            nombre:      "Museo del Prado",
            imagen:      "https://picsum.photos/seed/prado/600/400",
            categoria:   "Museo",
            descripcion: "Uno de los mejores museos del mundo con obras de Velázquez, Goya y El Greco."
        }
    ],

    "Italia": [
        {
            nombre:      "Coliseo Romano",
            imagen:      "https://picsum.photos/seed/coliseo/600/400",
            categoria:   "Arqueología",
            descripcion: "Anfiteatro del siglo I d.C. con capacidad para 80.000 espectadores."
        },
        {
            nombre:      "Venecia y el Canal Grande",
            imagen:      "https://picsum.photos/seed/venecia/600/400",
            categoria:   "Ciudad",
            descripcion: "Ciudad única construida sobre 118 islas conectadas por 400 puentes."
        },
        {
            nombre:      "Torre de Pisa",
            imagen:      "https://picsum.photos/seed/pisa/600/400",
            categoria:   "Monumento",
            descripcion: "Famosa torre inclinada del siglo XII ubicada en la Plaza de los Milagros."
        }
    ]

};


// ===============================
// OBTENER ATRACCIONES
// ✅ Retorna array de objetos — app.js lo itera
// ===============================

function getAttractions(countryName) {
    return attractionsData[countryName] || [];
}
