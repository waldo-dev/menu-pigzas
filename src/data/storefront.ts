import { site } from "../config/site";
import { INGREDIENTES, PRODUCTOS } from "./menu";
import { FAQ } from "./presencia";
import { defaultCopy } from "./storefront-copy";
import type { Operations, Storefront, StorefrontProduct } from "../lib/storefront-schema";

export const defaultStorefront: Storefront = {
  products: PRODUCTOS,
  bans: [
    {
      productId: "combo-pigzas-10000", image: "/img/banners/combo-pigzas.webp",
      description: "Pizza personal de 2 ingredientes, 3 nuggets, 3 empanadas y 3 tutos de pollo crispy.",
      action: "Armar mi combo",
    },
    {
      productId: "2x1-familiar", image: "/img/banners/2x1-familiar.webp",
      description: "Dos pizzas familiares a la piedra, cada una con 2 ingredientes a elección.",
      action: "Armar mi 2x1",
    },
  ],
  notices: [
    { text: "Combo Pigzas Individual por $10.000", href: "#combos" },
    { text: "2x1 Familiar desde $16.990", href: "#promos" },
    { text: "Despacho a Puente Alto y La Florida", href: "#contacto" },
  ],
  ingredients: [...INGREDIENTES],
  copy: defaultCopy,
  sections: { howTo: true, events: true, contact: true, faq: true, closing: true },
  faqs: [...FAQ],
  operations: {
    whatsapp: site.whatsapp, calle: site.direccion.calle, comuna: site.direccion.comuna,
    precioIngredienteExtra: site.precioIngredienteExtra, costoDelivery: site.costoDelivery,
    comunas: [...site.comunasDespacho], horas: site.horarioPorDia, pagos: [...site.mediosPago],
  },
};

const chile = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Santiago", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export const WEEKDAYS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"] as const;

export function santiagoTime(now = new Date()) {
  const parts = Object.fromEntries(chile.formatToParts(now).map(({ type, value }) => [type, value]));
  const day = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day))).getUTCDay();
  return { date: `${parts.year}-${parts.month}-${parts.day}`, day, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

export function activeProduct(product: StorefrontProduct, time = santiagoTime()) {
  const { vigencia } = product;
  return product.disponible !== false &&
    (!vigencia?.desde || time.date >= vigencia.desde) &&
    (!vigencia?.hasta || time.date <= vigencia.hasta) &&
    (!vigencia?.dias?.length || vigencia.dias.includes(time.day));
}

export function storefrontView(storefront: Storefront) {
  const time = santiagoTime();
  const products = storefront.products.filter((product) => activeProduct(product, time));
  const ids = new Set(products.map((product) => product.id));
  return { ...storefront, products, bans: storefront.bans.filter((banner) => ids.has(banner.productId)) };
}

export function openingRows(operations: Operations) {
  return WEEKDAYS.map((dias, index) => {
    const hours = operations.horas[index];
    return { dias, horas: hours?.join(" – ") ?? "Cerrado" };
  });
}

export function directions(operations: Operations) {
  const query = encodeURIComponent(`${operations.calle}, ${operations.comuna}, Chile`);
  return { url: `https://www.google.com/maps/search/?api=1&query=${query}`, embed: `https://maps.google.com/maps?q=${query}&output=embed` };
}

export const phoneLabel = (phone: string) => phone === site.whatsapp ? site.telefonoVisible : `+${phone}`;
