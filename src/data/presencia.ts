/** Presencia real de Pigzas: posts de Instagram y eventos donde han estado (fuente: IG y TikTok). */

export interface InstaPost {
  code: string;
  imagen: string;
  alt: string;
}

export const INSTAGRAM_POSTS: InstaPost[] = [
  { code: "DefYchLTlXF", imagen: "/img/instagram/DefYchLTlXF.jpg", alt: "Pigza de pepperoni y pimentón recién salida del horno" },
  { code: "C9GYGRXsLAf", imagen: "/img/instagram/C9GYGRXsLAf.jpg", alt: "Pigza Tocina, la regalona de nuestros clientes" },
  { code: "DecqNuDzdQz", imagen: "/img/instagram/DecqNuDzdQz.jpg", alt: "Pigza con aceitunas: ¡es Pigzaliciosa!" },
  { code: "DezrYbsT8yg", imagen: "/img/instagram/DezrYbsT8yg.jpg", alt: "Alitas en salsa barbacoa" },
  { code: "DezcneZTR8S", imagen: "/img/instagram/DezcneZTR8S.jpg", alt: "Promo 2x1: jueves con sabor a viernes" },
  { code: "DevPO5RT2Zc", imagen: "/img/instagram/DevPO5RT2Zc.jpg", alt: "Seguimos tomando pedidos" },
  { code: "DffiLBKI_jc", imagen: "/img/instagram/DffiLBKI_jc.jpg", alt: "Las mejores pizzas, según nuestros clientes" },
  { code: "DfVg8_CEzhv", imagen: "/img/instagram/DfVg8_CEzhv.jpg", alt: "Pigzas en el Carnaval Cultural Villa O'Higgins" },
];

/** Eventos y ferias donde Pigzas ha participado (captions de IG/TikTok, 2026). */
export const NOS_HAS_VISTO_EN = [
  "XIX Carnaval Cultural Villa O'Higgins",
  "Fiesta de la Chilenidad Villa Don Ramón",
  "Feria de Emprendedores Don Ramóncito",
  "Feria Costumbrista Villa Los Álamos",
  "Campeonato de Cueca Villa Portal Andino",
  "K-FEST ChisPop Edition · GeekUSM",
];

export const TIPOS_EVENTO = [
  "Cumpleaños",
  "Matrimonios",
  "Bautizos",
  "Aniversarios",
  "Despedidas de solteros/as",
  "Convivencias escolares",
  "Juntas familiares",
  "Eventos de empresa",
];

export const FAQ = [
  {
    q: "¿A qué comunas despachan?",
    a: "Despachamos a Puente Alto y La Florida. Al enviar tu pedido por WhatsApp te confirmamos el costo y el tiempo de despacho según tu dirección.",
  },
  {
    q: "¿Cómo hago mi pedido?",
    a: "Arma tu carrito aquí en la web y presiona “Enviar pedido por WhatsApp”. Nos llega con todo el detalle y te confirmamos por el mismo chat. Atendemos solo por WhatsApp.",
  },
  {
    q: "¿Puedo armar mi propia pizza?",
    a: "¡Sí! Toda Pigza lleva salsa de tomates casera, mozzarella y 2 ingredientes a elección: choclo, cebolla caramel, cebolla morada, pimentón, tomate, aceitunas, ají jalapeño, jamón vegano, choricillo, jamón, salame o pepperoni.",
  },
  {
    q: "¿Tienen opciones sin carne?",
    a: "Sí: puedes armar tu Pigza con ingredientes veggie y tenemos jamón vegano.",
  },
  {
    q: "¿Hacen pizzas para eventos?",
    a: "Sí. Llevamos nuestras Pigzas a la piedra a cumpleaños, convivencias escolares, matrimonios y eventos de empresa. Cotiza por WhatsApp con la fecha, cantidad de personas y comuna.",
  },
  {
    q: "¿Están en Uber Eats?",
    a: "Sí, nos encuentras en Uber Eats como “pigzaspizzeria”. Si pides directo por WhatsApp, hablas con nosotros sin intermediarios.",
  },
  {
    q: "¿Cuál es el horario de atención?",
    a: "Domingo a jueves de 13:00 a 22:30, y viernes y sábado de 13:00 a 01:00.",
  },
];
