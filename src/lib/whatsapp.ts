import { site } from "@/config/site";
import { productoPorId } from "@/data/menu";
import type { CartItem, CustomerData } from "@/types/menu";
import { clp } from "./format";

export const waLink = (msg: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const lineTotal = (i: CartItem) => {
  const p = productoPorId.get(i.productId);
  return p ? p.tamanos[i.sizeIndex].precio * i.qty : 0;
};

export function deliveryInfo(tipo: CustomerData["tipo"]) {
  if (tipo !== "delivery") return { costo: 0, label: "", pendiente: false };
  if (site.costoDelivery == null) return { costo: 0, label: "Por confirmar", pendiente: true };
  return { costo: site.costoDelivery, label: site.costoDelivery ? clp(site.costoDelivery) : "Gratis", pendiente: false };
}

export function buildOrderMessage(items: CartItem[], data: CustomerData) {
  const subtotal = items.reduce((s, i) => s + lineTotal(i), 0);
  const del = deliveryInfo(data.tipo);
  const lines = items.flatMap((i) => {
    const p = productoPorId.get(i.productId);
    if (!p) return [];
    const size = p.tamanos.length > 1 ? ` (${p.tamanos[i.sizeIndex].nombre})` : "";
    const note = i.note ? `\n   _${i.note}_` : "";
    return [`• ${i.qty}x ${p.nombre}${size} — ${clp(lineTotal(i))}${note}`];
  });
  const isDel = data.tipo === "delivery";
  return [
    `🐷 *Nuevo pedido web Pigzas*`,
    ``,
    ...lines,
    ``,
    `Subtotal: ${clp(subtotal)}`,
    isDel ? `Despacho: ${del.label}` : null,
    `*Total: ${clp(subtotal + del.costo)}*${del.pendiente ? " + despacho" : ""}`,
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
