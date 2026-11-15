import type { Category, Product } from "@/types/menu";

/**
 * MENÚ DE PIGZAS
 * ⚠️ Los PRECIOS no están publicados en sus redes: son REFERENCIALES.
 * Cuando llegue el catálogo oficial, se reemplazan aquí (o se conecta a un CMS/API
 * manteniendo los mismos tipos de `@/types/menu`).
 */

export const CATEGORIAS: Category[] = [
  { id: "promos", nombre: "Promos", icono: "🔥", descripcion: "Para compartir y ahorrar" },
  { id: "especiales", nombre: "De la Casa", icono: "🐷", descripcion: "Las regalonas de nuestros clientes" },
  { id: "arma", nombre: "Arma tu Pigza", icono: "🤤", descripcion: "Hasta 4 ingredientes a tu gusto" },
  { id: "clasicas", nombre: "Clásicas", icono: "🍕", descripcion: "Las de siempre, a la piedra" },
  { id: "veggie", nombre: "Veggie y Vegan", icono: "💚", descripcion: "Sin carne, con todo el sabor" },
  { id: "acompanamientos", nombre: "Para acompañar", icono: "🍗", descripcion: "El complemento perfecto" },
  { id: "bebidas", nombre: "Bebidas", icono: "🥤" },
];

/** Ingredientes de "Arma tu Pigza" (vistos en sus historias). CONFIRMAR lista completa. */
export const INGREDIENTES = [
  "Jamón", "Tocino", "Choricillo", "Pepperoni", "Pollo", "Champiñón",
  "Cebolla caramelizada", "Pimentón", "Aceituna", "Choclo", "Tomate", "Piña",
] as const;

/** Precios base REFERENCIALES */
const P = { individual: 4990, mediana: 8990, familiar: 12990 };
const tres = (extra = 0) => [
  { nombre: "Individual", precio: P.individual + extra },
  { nombre: "Mediana", precio: P.mediana + extra },
  { nombre: "Familiar", precio: P.familiar + extra },
];

export const PRODUCTOS: Product[] = [
  // ---------- PROMOS ----------
  {
    id: "promo-2x1",
    categoria: "promos",
    nombre: "2x1 Pigzas",
    descripcion: "¡El imperdible! 2 Pigzas artesanales a la piedra al precio de 1. Indica tus sabores en el comentario.",
    imagen: "/ilustraciones/promo-2x1.svg",
    imagenDestacada: "/ilustraciones/promo-2x1-solo.svg",
    tamanos: [
      { nombre: "2 Medianas", precio: P.mediana },
      { nombre: "2 Familiares", precio: P.familiar },
    ],
    precioAntes: P.mediana * 2,
    etiqueta: "Imperdible",
  },
  {
    id: "promo-pigza-alitas",
    categoria: "promos",
    nombre: "Pigza + Alitas BBQ",
    descripcion: "Pigza familiar de la casa + porción de alitas en salsa barbacoa.",
    imagen: "/ilustraciones/promo-pigza-alitas.svg",
    tamanos: [{ nombre: "Única", precio: 16990 }],
    precioAntes: 19980,
    etiqueta: "Combo",
  },

  // ---------- DE LA CASA ----------
  {
    id: "pigza-tocina",
    categoria: "especiales",
    nombre: "Pigza Tocina",
    descripcion: "La regalona de nuestros clientes: mozzarella, tocino, pollo, champiñón y salsa BBQ.",
    imagen: "/img/pigza-tocina.jpg",
    fotoReal: true,
    tamanos: [
      { nombre: "Mediana", precio: 10990 },
      { nombre: "Familiar", precio: 14990 },
    ],
    etiqueta: "La regalona",
  },
  {
    id: "pepperoni-pimenton",
    categoria: "especiales",
    nombre: "Pepperoni Pimentón",
    descripcion: "Mozzarella, abundante pepperoni y pimentón verde, horneada a la piedra.",
    imagen: "/img/instagram/DefYchLTlXF.jpg",
    fotoReal: true,
    tamanos: [
      { nombre: "Mediana", precio: 9990 },
      { nombre: "Familiar", precio: 12990 },
    ],
    etiqueta: "Favorita",
  },
  {
    id: "pigza-choriza",
    categoria: "especiales",
    nombre: "Pigza Choriza",
    descripcion: "Mozzarella, champiñones salteados, choricillo y cebolla caramelizada.",
    imagen: "/ilustraciones/pigza-choriza.svg",
    tamanos: [
      { nombre: "Mediana", precio: 10490 },
      { nombre: "Familiar", precio: 13990 },
    ],
  },

  // ---------- ARMA TU PIGZA ----------
  {
    id: "arma-tu-pigza",
    categoria: "arma",
    nombre: "Arma tu Pigza",
    descripcion: "Salsa de tomate y mozzarella + hasta 4 ingredientes a tu gusto.",
    imagen: "/ilustraciones/arma-tu-pigza.svg",
    armable: { max: 4 },
    tamanos: tres(1000),
    etiqueta: "Tú eliges",
  },

  // ---------- CLÁSICAS ----------
  {
    id: "napolitana",
    categoria: "clasicas",
    nombre: "Napolitana",
    descripcion: "Salsa de tomate, mozzarella, jamón, tomate, aceitunas y orégano.",
    imagen: "/ilustraciones/napolitana.svg",
    tamanos: tres(),
  },
  {
    id: "hawaiana",
    categoria: "clasicas",
    nombre: "Hawaiana",
    descripcion: "Salsa de tomate, mozzarella, jamón y piña.",
    imagen: "/ilustraciones/hawaiana.svg",
    tamanos: tres(),
  },
  {
    id: "carnivora",
    categoria: "clasicas",
    nombre: "Carnívora",
    descripcion: "Mozzarella, jamón, pepperoni, choricillo y pollo.",
    imagen: "/ilustraciones/carnivora.svg",
    tamanos: tres(1500),
  },
  {
    id: "jamon-queso",
    categoria: "clasicas",
    nombre: "Jamón Queso",
    descripcion: "La de siempre: salsa de tomate, mozzarella y jamón.",
    imagen: "/ilustraciones/jamon-queso.svg",
    tamanos: tres(),
  },

  // ---------- VEGGIE ----------
  {
    id: "vegetariana",
    categoria: "veggie",
    nombre: "Vegetariana",
    descripcion: "Mozzarella, champiñón, pimentón, choclo, aceitunas y cebolla morada.",
    imagen: "/ilustraciones/vegetariana.svg",
    tamanos: [
      { nombre: "Mediana", precio: P.mediana + 500 },
      { nombre: "Familiar", precio: P.familiar + 500 },
    ],
  },
  {
    id: "vegan-pigza",
    categoria: "veggie",
    nombre: "Vegan Pigza",
    descripcion: "100% vegetal: queso vegano, champiñón, pimentón, tomate y aceitunas.",
    imagen: "/ilustraciones/vegan-pigza.svg",
    tamanos: [
      { nombre: "Mediana", precio: P.mediana + 1500 },
      { nombre: "Familiar", precio: P.familiar + 1500 },
    ],
    etiqueta: "Vegana",
  },

  // ---------- ACOMPAÑAMIENTOS ----------
  {
    id: "alitas-bbq",
    categoria: "acompanamientos",
    nombre: "Alitas BBQ",
    descripcion: "Nuestras alitas en salsa barbacoa. Un buen complemento para toda ocasión.",
    imagen: "/img/alitas-bbq.jpg",
    fotoReal: true,
    tamanos: [
      { nombre: "6 unid.", precio: 5490 },
      { nombre: "12 unid.", precio: 9990 },
    ],
  },
  {
    id: "salchipapas",
    categoria: "acompanamientos",
    nombre: "Salchipapas",
    descripcion: "Papas fritas con vienesas y salsas a elección.",
    imagen: "/ilustraciones/salchipapas.svg",
    tamanos: [{ nombre: "Porción", precio: 4990 }],
  },

  // ---------- BEBIDAS ----------
  {
    id: "bebida-lata",
    categoria: "bebidas",
    nombre: "Bebida en lata",
    descripcion: "350 ml. Indica el sabor en el comentario.",
    imagen: "/ilustraciones/bebida-lata.svg",
    tamanos: [{ nombre: "350 ml", precio: 1500 }],
  },
  {
    id: "bebida-15",
    categoria: "bebidas",
    nombre: "Bebida 1.5 L",
    descripcion: "Para compartir. Indica el sabor en el comentario.",
    imagen: "/ilustraciones/bebida-15.svg",
    tamanos: [{ nombre: "1.5 L", precio: 2990 }],
  },
];

export const productosDisponibles = PRODUCTOS.filter((p) => p.disponible !== false);
export const productoPorId = new Map(productosDisponibles.map((p) => [p.id, p]));
