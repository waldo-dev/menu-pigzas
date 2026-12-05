import { site } from "@/config/site";
import { productoPorId } from "@/data/menu";
import type { CartItem, CustomerData } from "@/types/menu";
import { clp } from "./format";
import { costoExtras, resumenIngredientes } from "./ingredientes";
import { defaultStorefront } from "@/data/storefront";
import type { Operations } from "./storefront-schema";
import type { Product } from "@/types/menu";

export const waLink = (msg: string, phone: string = site.whatsapp) => `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

type Catalog = ReadonlyMap<string, Product>;

export const lineTotal = (i: CartItem, catalog: Catalog = productoPorId, ops = defaultStorefront.operations) => {
  const precio = catalog.get(i.productId)?.tamanos[i.sizeIndex]?.precio;
  return precio == null ? 0 : (precio + ingredientesExtra(i, catalog, ops).costo) * i.qty;
};

export function ingredientesExtra(item: CartItem, catalog: Catalog = productoPorId, ops = defaultStorefront.operations) {
  const armable = catalog.get(item.productId)?.armable;
  return costoExtras(armable ? item.ingredientesPorPizza ?? [] : [], armable?.incluidos ?? 0, ops.precioIngredienteExtra);
}

export const totalExtrasPendientes = (items: CartItem[], catalog: Catalog = productoPorId, ops = defaultStorefront.operations) => items.reduce((total, item) => {
  const extras = ingredientesExtra(item, catalog, ops);
  return total + (extras.pendiente ? extras.cantidad * item.qty : 0);
}, 0);

export function deliveryInfo(tipo: CustomerData["tipo"], ops: Operations = defaultStorefront.operations) {
  if (tipo !== "delivery") return { costo: 0, label: "", pendiente: false };
  if (ops.costoDelivery == null) return { costo: 0, label: "Por confirmar", pendiente: true };
  return { costo: ops.costoDelivery, label: ops.costoDelivery ? clp(ops.costoDelivery) : "Gratis", pendiente: false };
}

export function buildOrderMessage(items: CartItem[], data: CustomerData, catalog: Catalog = productoPorId, ops = defaultStorefront.operations, code?: string) {
  const subtotal = items.reduce((s, i) => s + lineTotal(i, catalog, ops), 0);
  const del = deliveryInfo(data.tipo, ops);
  const pendientes = totalExtrasPendientes(items, catalog, ops);
  const lines = items.flatMap((i) => {
    const p = catalog.get(i.productId);
    if (!p) return [];
    const size = p.tamanos.length > 1 ? ` (${p.tamanos[i.sizeIndex].nombre})` : "";
    const detalle = [
      p.incluye?.length ? `Incluye: ${p.incluye.join(", ")}` : "",
      ...resumenIngredientes(i.ingredientesPorPizza ?? []),
      i.note ? `Comentario: ${i.note}` : "",
    ].filter(Boolean).map((linea) => `   ${linea}`);
    return [`• ${i.qty}x ${p.nombre}${size} — ${clp(lineTotal(i, catalog, ops))}`, ...detalle];
  });
  const isDel = data.tipo === "delivery";
  return [
    `🐷 *Nuevo pedido web Pigzas${code ? ` · ${code}` : ""}*`,
    ``,
    ...lines,
    ``,
    `Subtotal: ${clp(subtotal)}`,
    isDel ? `Despacho: ${del.label}` : null,
    pendientes ? `Ingredientes extra por cotizar: ${pendientes}` : null,
    `*Total: ${clp(subtotal + del.costo)}*${del.pendiente ? " + despacho" : ""}${pendientes ? " + ingredientes extra" : ""}`,
    ``,
    `👤 ${data.nombre}`,
    `📞 ${data.telefono}`,
    isDel ? `🛵 Despacho a: ${data.direccion}, ${data.comuna}` : `🏪 Retiro en local (${ops.calle})`,
    `💳 Pago: ${data.pago}`,
    data.comentario ? `📝 ${data.comentario}` : null,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");
}
