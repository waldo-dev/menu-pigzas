/**
 * Datos del negocio. Fuente: Instagram @pigzas_, TikTok @pigzaspigzas y
 * perfil de WhatsApp Business de Pigzas (nov 2026).
 * ⚠️ Marcado "CONFIRMAR" = falta validarlo con Pigzas.
 */
export const site = {
  nombre: "Pigzas Pizzería",
  nombreCorto: "Pigzas",
  slogan: "Son Pigzaliciosas",
  descripcion:
    "Pizzería artesanal en Puente Alto. Pigzas a la piedra con salsa de tomates casera, promos 2x1 y 3x2, Arma tu Pigza y despacho a Puente Alto y La Florida. Pide fácil por WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pigzas.cl",

  whatsapp: "56935895899",
  telefonoVisible: "+56 9 3589 5899",
  instagram: { url: "https://www.instagram.com/pigzas_/", usuario: "@pigzas_", seguidores: 1510, publicaciones: 291 },
  tiktok: { url: "https://www.tiktok.com/@pigzaspigzas", usuario: "@pigzaspigzas", meGusta: 687 },
  facebook: { url: "https://www.facebook.com/pigzaspigzas", usuario: "pigzaspigzas" },
  /** Aparecen en Uber Eats como "pigzaspizzeria" (afiches). Link de búsqueda hasta tener el directo. */
  uberEats: { url: "https://www.ubereats.com/cl/search?q=pigzas", usuario: "pigzaspizzeria" },

  direccion: {
    calle: "Araucaria 666",
    comuna: "Puente Alto",
    region: "Región Metropolitana",
    codigoPostal: "8180740",
    pais: "CL",
    lat: -33.6045,
    lng: -70.5745,
  },
  mapaUrl: "https://maps.google.com/?q=Araucaria+666,+Puente+Alto,+Chile",
  mapaEmbed: "https://maps.google.com/maps?q=Araucaria%20666%2C%20Puente%20Alto%2C%20Chile&z=15&output=embed",
  comunasDespacho: ["Puente Alto", "La Florida"],

  /** null = "se confirma por WhatsApp" (no se suma al total). CONFIRMAR */
  costoDelivery: null as number | null,
  precioIngredienteExtra: null as number | null,

  /** Índice 0 = domingo … 6 = sábado. Si cierra pasada medianoche, la hora de cierre es menor. */
  horarioPorDia: [
    ["13:00", "22:30"],
    ["13:00", "22:30"],
    ["13:00", "22:30"],
    ["13:00", "22:30"],
    ["13:00", "22:30"],
    ["13:00", "01:00"],
    ["13:00", "01:00"],
  ] as ([string, string] | null)[],
  horariosTexto: [
    { dias: "Domingo a Jueves", horas: "13:00 – 22:30" },
    { dias: "Viernes y Sábado", horas: "13:00 – 01:00" },
  ],

  /** CONFIRMAR */
  mediosPago: ["Efectivo", "Transferencia", "Tarjeta débito / crédito"],
} as const;

export type Site = typeof site;
