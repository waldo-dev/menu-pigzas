import { z } from "zod";
import { defaultCopy } from "../data/storefront-copy";

const text = (length: number) => z.string().trim().min(1).max(length);
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80);
const image = z.string().max(400).regex(/^\/(?:img\/[\w./-]+|ilustraciones\/[\w./-]+|api\/media\/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12})$/).refine((path) => !path.includes(".."));
const hhmm = z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/);
const days = z.array(z.number().int().min(0).max(6)).max(7);
const money = z.number().int().min(0).max(10000000);
const slug = z.enum(["combos", "promos", "arma", "favoritas", "veggie", "acompanamientos", "bebidas"]);
const date = z.iso.date();

export const productSchema = z.object({
  id, categoria: slug, nombre: text(90), descripcion: text(380), imagen: image,
  fotoReal: z.boolean().optional(), imagenDestacada: image.optional(),
  tamanos: z.array(z.object({ nombre: text(65), precio: money })).min(1).max(12),
  precioAntes: money.optional(), etiqueta: text(55).optional(),
  incluye: z.array(text(140)).max(12).optional(),
  arte: z.object({ grande: text(40), chico: text(100) }).optional(),
  tieneFoto: z.boolean().optional(), imagenReferencial: z.boolean().optional(),
  armable: z.object({ incluidos: z.number().int().min(0).max(12), pizzas: z.number().int().min(1).max(8).optional() }).optional(),
  precioReferencial: z.boolean().optional(), disponible: z.boolean().optional(),
  vigencia: z.object({ desde: date.optional(), hasta: date.optional(), dias: days.optional() }).refine(
    ({ desde, hasta }) => !desde || !hasta || desde <= hasta,
    "La fecha final debe ser posterior o igual a la inicial.",
  ).optional(),
});

export const storefrontSchema = z.object({
  products: z.array(productSchema).min(1).max(300),
  bans: z.array(z.object({
    productId: id, image, description: text(240), action: text(42),
  })).max(8),
  notices: z.array(z.object({
    text: text(110), href: z.enum(["#combos", "#promos", "#cat-arma", "#pizzas", "#acompanamientos", "#bebidas", "#contacto"]),
  })).max(8),
  ingredients: z.array(text(50)).min(1).max(32),
  copy: z.object({
    buildTitle: text(75), buildDescription: text(230),
    orderTitle: text(75), orderDescription: text(230),
    eventTitle: text(75), eventDescription: text(300),
    closingTitle: text(75), closingDescription: text(230),
  }).default(defaultCopy),
  sections: z.object({ howTo: z.boolean(), events: z.boolean(), contact: z.boolean(), faq: z.boolean(), closing: z.boolean() }),
  faqs: z.array(z.object({ q: text(120), a: text(600) })).max(20),
  operations: z.object({
    whatsapp: z.string().regex(/^[1-9]\d{7,14}$/), calle: text(150), comuna: text(70),
    precioIngredienteExtra: money.nullable(), costoDelivery: money.nullable(),
    comunas: z.array(text(65)).min(1).max(30),
    horas: z.array(z.tuple([hhmm, hhmm]).nullable()).length(7),
    pagos: z.array(text(60)).min(1).max(12),
  }),
}).superRefine((value, ctx) => {
  const products = new Set(value.products.map((product) => product.id));
  if (products.size !== value.products.length) {
    ctx.addIssue({ code: "custom", path: ["products"], message: "Los códigos de producto deben ser únicos." });
  }
  if (value.bans.some((banner) => !products.has(banner.productId))) {
    ctx.addIssue({ code: "custom", path: ["bans"], message: "Cada banner debe apuntar a un producto de la carta." });
  }
  for (const key of ["ingredients", "comunas", "pagos"] as const) {
    const values = key === "ingredients" ? value.ingredients : value.operations[key];
    if (new Set(values.map((value) => value.toLocaleLowerCase("es-CL"))).size !== values.length) {
      ctx.addIssue({ code: "custom", path: [key], message: "Hay valores repetidos." });
    }
  }
});

export type Storefront = z.infer<typeof storefrontSchema>;
export type StorefrontProduct = Storefront["products"][number];
export type Operations = Storefront["operations"];

