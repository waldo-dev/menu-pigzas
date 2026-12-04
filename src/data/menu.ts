import type { Category, Product } from "@/types/menu";
import { FOTOS } from "./fotos.generated";

/**
 * MENÚ DE PIGZAS
 * Fuente: afiches oficiales de Pigzas (reenviados por WhatsApp, 2026; guardados en docs/referencias/afiches).
 * Fotos: se ponen en public/img/productos/<id>.jpg (ver docs/prompts-imagenes.md) y se aplican solas.
 *  - Promos: precios REALES de los afiches.
 *  - Pizzas sueltas y acompañamientos: los afiches no traen precio → `precioReferencial: true`.
 * Tamaños: Personal y Familiar (no trabajan mediana). Toda Pigza armable incluye 2 ingredientes.
 */

export const CATEGORIAS: Category[] = [
  { id: "combos", nombre: "Combos", icono: "🍕" },
  { id: "promos", nombre: "Promociones", icono: "🔥" },
  { id: "arma", nombre: "Arma tu Pigza", icono: "🤤", descripcion: "Salsa casera, mozzarella y 2 ingredientes a tu gusto" },
  { id: "favoritas", nombre: "Pizzas", icono: "🍕" },
  { id: "acompanamientos", nombre: "Acompañamientos", icono: "🍗" },
  { id: "bebidas", nombre: "Bebidas", icono: "🥤", descripcion: "Sabores según stock." },
];

export const CARTA = CATEGORIAS.map((category) => ({
  ...category,
  anchor: category.id === "arma" ? "cat-arma" : category.id === "favoritas" ? "pizzas" : category.id,
}));

/** Ingredientes vigentes (afiche "Ingredientes"). Base: salsa de tomates receta casera + queso mozzarella. */
export const INGREDIENTES = [
  "Choclo", "Cebolla caramel", "Cebolla morada", "Pimentón", "Tomate", "Aceitunas",
  "Ají jalapeño", "Jamón vegano", "Choricillo", "Jamón", "Salame", "Pepperoni",
] as const;

/** Toda Pigza armable incluye 2 ingredientes */
const DOS = { incluidos: 2 } as const;

/** Precio de pizza suelta: NO publicado → referencial */
const PIZZA = [
  { nombre: "Personal", precio: 5990 },
  { nombre: "Familiar", precio: 11990 },
];

const pizza = (id: string, nombre: string, ingredientes: string, extra: Partial<Product> = {}): Product => ({
  id,
  categoria: "favoritas",
  nombre,
  descripcion: `Salsa de tomates casera, mozzarella, ${ingredientes}.`,
  imagen: `/ilustraciones/${id}.svg`,
  tamanos: PIZZA,
  precioReferencial: true,
  ...extra,
});

export const PRODUCTOS: Product[] = [
  {
    id: "combo-pigzas-10000",
    categoria: "combos",
    nombre: "Combo Pigzas Individual",
    descripcion: "1 pizza personal con 2 ingredientes a elección, 3 nuggets, 3 empanadas y 3 tutos de pollo crispy.",
    imagen: "/img/banners/combo-pigzas.webp",
    imagenReferencial: true,
    incluye: ["1 pizza personal con 2 ingredientes a elección", "3 nuggets", "3 empanadas", "3 tutos de pollo crispy"],
    tamanos: [{ nombre: "Combo", precio: 10000 }],
    armable: DOS,
  },
  // ---------- PROMOS (precios reales de los afiches) ----------
  {
    id: "2x1-familiar",
    arte: { grande: "2x1", chico: "Familiar" },
    categoria: "promos",
    nombre: "2x1 Familiar",
    descripcion: "2 Pigzas familiares de 2 ingredientes cada una. ¡Disfruta en familia!",
    imagen: "/ilustraciones/promo-2x1.svg",
    imagenDestacada: "/ilustraciones/promo-2x1-solo.svg",
    incluye: ["2 Pigzas familiares", "2 ingredientes cada una"],
    tamanos: [
      { nombre: "Lunes a jueves", precio: 16990 },
      { nombre: "Fin de semana", precio: 17990 },
    ],
    armable: { incluidos: 2, pizzas: 2 },
    etiqueta: "Precio según el día",
  },
  {
    id: "3x2-familiar",
    arte: { grande: "3x2", chico: "Familiar" },
    categoria: "combos",
    nombre: "3x2 Familiar",
    descripcion: "3 Pigzas familiares de 2 ingredientes cada una. Para el carrete o la junta.",
    imagen: "/ilustraciones/promo-2x1.svg",
    incluye: ["3 Pigzas familiares", "2 ingredientes cada una"],
    tamanos: [{ nombre: "Promo", precio: 23990 }],
    armable: { incluidos: 2, pizzas: 3 },
    etiqueta: "3x2",
  },
  {
    id: "2x1-personal",
    arte: { grande: "2x1", chico: "Personal" },
    categoria: "combos",
    nombre: "2x1 Personal",
    descripcion: "2 Pigzas personales de 2 ingredientes.",
    imagen: "/ilustraciones/promo-2x1.svg",
    incluye: ["2 Pigzas personales", "2 ingredientes cada una"],
    tamanos: [{ nombre: "Promo", precio: 9000 }],
    armable: { incluidos: 2, pizzas: 2 },
    etiqueta: "2x1",
  },
  {
    id: "personal-elige-opcion",
    arte: { grande: "1+1", chico: "Personal + extra" },
    categoria: "combos",
    nombre: "Personal + Acompañamiento",
    descripcion: "Pigza personal de 2 ingredientes + elige un acompañamiento.",
    imagen: "/ilustraciones/promo-2x1.svg",
    incluye: ["1 Pigza personal de 2 ingredientes", "1 acompañamiento a elección"],
    tamanos: [
      { nombre: "+ 4 Nuggets", precio: 7490 },
      { nombre: "+ 4 Aros de cebolla", precio: 7490 },
      { nombre: "+ 3 Empanadas de queso", precio: 7490 },
      { nombre: "+ 3 Tutitos krispi", precio: 7490 },
    ],
    armable: DOS,
    etiqueta: "Elige una opción",
  },
  {
    id: "promo-fin-de-semana",
    arte: { grande: "Finde", chico: "2 personales + empanadas" },
    categoria: "promos",
    nombre: "Promo Fin de Semana",
    descripcion: "2 Pigzas personales de 2 ingredientes + 5 empanadas de queso + bebida lata.",
    imagen: "/ilustraciones/promo-2x1.svg",
    incluye: ["2 Pigzas personales de 2 ingredientes", "5 empanadas de queso", "Bebida lata (según stock)"],
    tamanos: [{ nombre: "Promo", precio: 13490 }],
    armable: { incluidos: 2, pizzas: 2 },
    etiqueta: "Fin de semana",
  },
  {
    id: "promo-personal-aros",
    arte: { grande: "2+", chico: "Personales + aros" },
    categoria: "combos",
    nombre: "La Promo Personal · Aros",
    descripcion: "2 Pigzas personales + papa frita individual + 10 aritos de cebolla + bebida lata.",
    imagen: "/ilustraciones/promo-2x1.svg",
    incluye: ["2 Pigzas personales de 2 ingredientes", "Papa frita individual", "10 aritos de cebolla", "Bebida lata (según stock)"],
    tamanos: [{ nombre: "Promo", precio: 14290 }],
    armable: { incluidos: 2, pizzas: 2 },
  },
  {
    id: "promo-personal-nuggets",
    arte: { grande: "2+", chico: "Personales + nuggets" },
    categoria: "combos",
    nombre: "La Promo Personal · Nuggets",
    descripcion: "2 Pigzas personales + papa frita individual + 10 nuggets de pollo + bebida lata.",
    imagen: "/ilustraciones/promo-2x1.svg",
    incluye: ["2 Pigzas personales de 2 ingredientes", "Papa frita individual", "10 nuggets de pollo", "Bebida lata (según stock)"],
    tamanos: [{ nombre: "Promo", precio: 14590 }],
    armable: { incluidos: 2, pizzas: 2 },
  },
  {
    id: "momentos-unicos",
    arte: { grande: "+12", chico: "Familiar + nuggets" },
    categoria: "combos",
    nombre: "Momentos Únicos",
    descripcion: "Pigza familiar de 2 ingredientes + 12 nuggets + bebida.",
    imagen: "/ilustraciones/promo-2x1.svg",
    incluye: ["1 Pigza familiar de 2 ingredientes", "12 nuggets", "Bebida (según stock)"],
    tamanos: [{ nombre: "Promo", precio: 17690 }],
    armable: DOS,
  },
  {
    id: "me-comi-una-salchipapa",
    arte: { grande: "+1", chico: "Familiar + salchipapa" },
    categoria: "combos",
    nombre: "Me comí una Salchipapa",
    descripcion: "Pigza familiar de 2 ingredientes + salchipapa familiar + bebida.",
    imagen: "/ilustraciones/promo-2x1.svg",
    incluye: ["1 Pigza familiar de 2 ingredientes", "Salchipapa familiar", "Bebida (según stock)"],
    tamanos: [{ nombre: "Promo", precio: 19990 }],
    armable: DOS,
  },

  // ---------- ARMA TU PIGZA ----------
  {
    id: "arma-tu-pigza",
    categoria: "arma",
    nombre: "Arma tu Pigza",
    descripcion: "Salsa de tomates receta casera + queso mozzarella + 2 ingredientes a tu gusto.",
    imagen: "/ilustraciones/arma-tu-pigza.svg",
    armable: DOS,
    tamanos: PIZZA,
    precioReferencial: true,
    etiqueta: "Tú eliges",
  },

  // ---------- FAVORITAS (combinaciones de 2 ingredientes) ----------
  pizza("pepperoni-pimenton", "Pepperoni Pimentón", "pepperoni y pimentón", {
    imagen: "/img/instagram/DefYchLTlXF.jpg",
    fotoReal: true,
    etiqueta: "Favorita",
  }),
  pizza("pepperoni-jalapeno", "Pepperoni Picante", "pepperoni y ají jalapeño", { etiqueta: "Picante 🌶️" }),
  pizza("choricillo-cebolla", "Choricillo Caramel", "choricillo y cebolla caramelizada"),
  pizza("salame-aceituna", "Salame Aceituna", "salame y aceitunas"),
  pizza("jamon-tomate", "Jamón Tomate", "jamón y tomate"),

  // ---------- VEGGIE ----------
  pizza("choclo-tomate", "Choclo Tomate", "choclo y tomate", { categoria: "veggie", etiqueta: "Veggie" }),
  pizza("jamon-vegano-cebolla", "Jamón Vegano", "jamón vegano y cebolla morada", { categoria: "veggie", etiqueta: "Jamón vegano" }),

  // ---------- ACOMPAÑAMIENTOS (afiche "Desea agregar a su pedido") ----------
  { id: "papitas-fritas", categoria: "acompanamientos", nombre: "Papitas fritas caseras", descripcion: "Papas fritas caseras, doraditas.", imagen: "/img/agregados/papas-fritas.jpg", tamanos: [{ nombre: "Individual", precio: 2990 }], precioReferencial: true },
  { id: "salchipapas", categoria: "acompanamientos", nombre: "Salchipapas", descripcion: "Papas fritas con vienesas y salsas.", imagen: "/img/agregados/salchipapas.jpg", tamanos: [{ nombre: "Individual", precio: 3990 }, { nombre: "Familiar", precio: 6990 }], precioReferencial: true },
  { id: "empanadas-queso", categoria: "acompanamientos", nombre: "Empanadas de queso", descripcion: "Empanaditas fritas de queso.", imagen: "/img/agregados/empanadas-queso.jpg", tamanos: [{ nombre: "3 unid.", precio: 2990 }, { nombre: "5 unid.", precio: 4490 }], precioReferencial: true },
  { id: "nuggets", categoria: "acompanamientos", nombre: "Nuggets de pollo", descripcion: "Nuggets crujientes.", imagen: "/img/agregados/nuggets.jpg", tamanos: [{ nombre: "6 unid.", precio: 2990 }, { nombre: "12 unid.", precio: 5490 }], precioReferencial: true },
  { id: "alitas-bbq", categoria: "acompanamientos", nombre: "Alitas BBQ", descripcion: "Nuestras alitas en salsa barbacoa. Un buen complemento para toda ocasión.", imagen: "/img/alitas-bbq.jpg", fotoReal: true, tamanos: [{ nombre: "6 unid.", precio: 5490 }, { nombre: "12 unid.", precio: 9990 }], precioReferencial: true },
  { id: "tutitos-krispi", categoria: "acompanamientos", nombre: "Tutitos krispi", descripcion: "Pollo apanado y crujiente.", imagen: "/img/agregados/tutitos-krispi.jpg", tamanos: [{ nombre: "3 unid.", precio: 3990 }], precioReferencial: true },
  { id: "aritos-cebolla", categoria: "acompanamientos", nombre: "Aritos de cebolla", descripcion: "Aros de cebolla apanados.", imagen: "/img/agregados/aritos-cebolla.jpg", tamanos: [{ nombre: "6 unid.", precio: 2490 }, { nombre: "10 unid.", precio: 3490 }], precioReferencial: true },
  { id: "salsas", categoria: "acompanamientos", nombre: "Salsas", descripcion: "Para acompañar. Indica cuál en el comentario.", imagen: "/img/agregados/salsas.jpg", tamanos: [{ nombre: "Porción", precio: 500 }], precioReferencial: true },
  // Agotados en el afiche: se dejan listos para reactivar
  { id: "palitos-queso", categoria: "acompanamientos", nombre: "Palitos de queso", descripcion: "Palitos de queso apanados.", imagen: "/img/agregados/nuggets.jpg", tamanos: [{ nombre: "Porción", precio: 3990 }], disponible: false },
  { id: "mini-donitas", categoria: "acompanamientos", nombre: "Mini donitas artesanales", descripcion: "Donitas artesanales.", imagen: "/img/agregados/nuggets.jpg", tamanos: [{ nombre: "Porción", precio: 2990 }], disponible: false },

  // ---------- BEBIDAS ----------
  { id: "bebida-lata", categoria: "bebidas", nombre: "Bebida lata", descripcion: "Coca-Cola, Sprite, Fanta y más, según stock. Indica cuál en el comentario.", imagen: "/ilustraciones/bebida-lata.svg", tamanos: [{ nombre: "350 ml", precio: 1500 }], precioReferencial: true },
  { id: "bebida-15", categoria: "bebidas", nombre: "Bebida 1.5 L", descripcion: "Kem, Bilz, Pepsi y más, según stock. Indica cuál en el comentario.", imagen: "/img/agregados/bebidas.jpg", tamanos: [{ nombre: "1.5 L", precio: 2990 }], precioReferencial: true },
];

/** Aplica las fotos de public/img/productos (generadas con Flow) sobre las imágenes de respaldo. */
for (const p of PRODUCTOS) {
  const foto = FOTOS[p.id];
  if (foto) {
    p.imagen = foto;
    p.imagenDestacada = undefined;
    p.fotoReal = false;
    p.imagenReferencial = true;
  }
  p.tieneFoto = !!foto || !!p.fotoReal || !!p.imagenReferencial;
}

export const fotoHero = FOTOS["hero"];

export const productosDisponibles = PRODUCTOS.filter((p) => p.disponible !== false);
export const productoPorId = new Map(productosDisponibles.map((p) => [p.id, p]));
