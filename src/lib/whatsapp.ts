import { site } from "@/config/site";
import { productoPorId } from "@/data/menu";
import type { CartItem, CustomerData } from "@/types/menu";
import { clp } from "./format";
import { costoExtras, resumenIngredientes } from "./ingredientes";

export const waLink = (msg: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const lineTotal = (i: CartItem) => {
  const precio = productoPorId.get(i.productId)?.tamanos[i.sizeIndex]?.precio;
  return precio == null ? 0 : (precio + ingredientesExtra(i).costo) * i.qty;
};

export function ingredientesExtra(item: CartItem) {
  const armable = productoPorId.get(item.productId)?.armable;
  return costoExtras(armable ? item.ingredientesPorPizza ?? [] : [], armable?.incluidos ?? 0);
}

export const totalExtrasPendientes = (items: CartItem[]) => items.reduce((total, item) => {
  const extras = ingredientesExtra(item);
  return total + (extras.pendiente ? extras.cantidad * item.qty : 0);
}, 0);

export function deliveryInfo(tipo: CustomerData["tipo"]) {
  if (tipo !== "delivery") return { costo: 0, label: "", pendiente: false };
  if (site.costoDelivery == null) return { costo: 0, label: "Por confirmar", pendiente: true };
  return { costo: site.costoDelivery, label: site.costoDelivery ? clp(site.costoDelivery) : "Gratis", pendiente: false };
}

export function buildOrderMessage(items: CartItem[], data: CustomerData) {
  const subtotal = items.reduce((s, i) => s + lineTotal(i), 0);
  const del = deliveryInfo(data.tipo);
  const pendientes = totalExtrasPendientes(items);
  const lines = items.flatMap((i) => {
    const p = productoPorId.get(i.productId);
    if (!p) return [];
    const size = p.tamanos.length > 1 ? ` (${p.tamanos[i.sizeIndex].nombre})` : "";
    const detalle = [
      p.incluye?.length ? `Incluye: ${p.incluye.join(", ")}` : "",
      ...resumenIngredientes(i.ingredientesPorPizza ?? []),
      i.note ? `Comentario: ${i.note}` : "",
    ].filter(Boolean).map((linea) => `   ${linea}`);
    return [`• ${i.qty}x ${p.nombre}${size} — ${clp(lineTotal(i))}`, ...detalle];
  });
  const isDel = data.tipo === "delivery";
  return [
    `🐷 *Nuevo pedido web Pigzas*`,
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
    isDel ? `🛵 Despacho a: ${data.direccion}, ${data.comuna}` : `🏪 Retiro en local (${site.direccion.calle})`,
    `💳 Pago: ${data.pago}`,
    data.comentario ? `📝 ${data.comentario}` : null,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");
}
