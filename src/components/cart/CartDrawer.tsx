"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import clsx from "clsx";
import { Bike, Minus, Plus, Store, Trash2 } from "lucide-react";
import { site } from "@/config/site";
import { clp } from "@/lib/format";
import { buildOrderMessage, deliveryInfo, lineTotal, totalExtrasPendientes, waLink } from "@/lib/whatsapp";
import { resumenIngredientes } from "@/lib/ingredientes";
import { CUSTOMER_KEY } from "@/lib/fulfillment";
import type { CustomerData, Fulfillment } from "@/types/menu";
import { useStore } from "@/components/store/StoreProvider";
import { Sheet } from "@/components/ui/Sheet";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

type ContactData = Omit<CustomerData, keyof Fulfillment>;
const EMPTY: ContactData = { nombre: "", telefono: "", pago: site.mediosPago[0], comentario: "" };

export function CartDrawer() {
  const { items, subtotal, changeQty, remove, cartOpen, setCartOpen, fulfillment, updateFulfillment, saveFulfillment, catalog, storefront, checkout } = useStore();
  const ops = storefront.operations;
  // El formulario solo se muestra con productos en el carrito (que se cargan después de hidratar),
  // así que leer los datos guardados en el inicializador no produce diferencias con el HTML del servidor.
  const [contact, setData] = useState<ContactData>(() => {
    if (typeof window === "undefined") return EMPTY;
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOMER_KEY) ?? "null");
      return saved ? { ...EMPTY, ...saved, comentario: "" } : EMPTY;
    } catch {
      return EMPTY;
    }
  });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<{ code: string; whatsapp: string } | null>(null);
  const retry = useRef<{ signature: string; key: string } | null>(null);

  const set = <K extends keyof ContactData>(k: K, v: ContactData[K]) => setData((d) => ({ ...d, [k]: v }));
  const data = { ...contact, ...fulfillment, pago: ops.pagos.includes(contact.pago) ? contact.pago : ops.pagos[0] };
  const del = deliveryInfo(data.tipo, ops);
  const extrasPendientes = totalExtrasPendientes(items, catalog, ops);
  const isDel = data.tipo === "delivery";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length || busy) return;
    setError("");
    saveFulfillment(fulfillment);
    try {
      const { nombre, telefono, direccion, comuna, tipo, pago } = data;
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify({ nombre, telefono, direccion, comuna, tipo, pago }));
    } catch {
      /* noop */
    }
    const customer = { ...data, direccion: data.direccion.trim() };
    if (!checkout) {
      window.open(waLink(buildOrderMessage(items, customer, catalog, ops), ops.whatsapp), "_blank", "noopener");
      setSent(true);
      return;
    }
    setBusy(true);
    setReceipt(null);
    try {
      const order = { items, customer, expectedSubtotal: subtotal, expectedDelivery: del.pendiente ? null : del.costo, expectedExtras: extrasPendientes };
      const signature = JSON.stringify(order);
      if (retry.current?.signature !== signature) retry.current = { signature, key: crypto.randomUUID() };
      const response = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...order, requestKey: retry.current.key }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setReceipt(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo registrar el pedido. Intenta de nuevo.");
    } finally {
      setBusy(false);
    }
  };

  const n = items.reduce((s, i) => s + i.qty, 0);
  const field = "mt-1.5 w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-base outline-none transition placeholder:text-muted/70 hover:border-pig/60 focus:border-brand focus:ring-4 focus:ring-brand/10";
  const select = `${field} select-chevron pr-11`;

  return (
    <Sheet open={cartOpen} onClose={() => { setCartOpen(false); setSent(false); }} label="Tu pedido" variant="side">
      <div className="border-b border-line px-6 pt-5 pb-4">
        <h2 className="text-3xl font-extrabold">Tu pedido 🐷</h2>
        <p className="text-sm text-muted">{items.length ? `${n} ${n === 1 ? "producto" : "productos"}` : "Aún no agregas nada"}</p>
      </div>

      {!items.length ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <Image src="/logo.png" alt="" width={160} height={133} className="w-36 animate-float" />
          <p className="text-lg font-bold">¡El cerdito tiene hambre!</p>
          <p className="text-muted">Agrega tus Pigzas favoritas y envíanos el pedido por WhatsApp.</p>
          <a href="#menu" onClick={() => setCartOpen(false)} className="rounded-full bg-brand px-6 py-3 font-extrabold text-white shadow-[0_4px_0_var(--color-brand-dark)] transition hover:-translate-y-0.5 hover:bg-brand-dark active:translate-y-1 active:shadow-none">
            Ver el menú
          </a>
        </div>
      ) : (
        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-4">
            <ul className="divide-y divide-dashed divide-line">
              {items.map((i) => {
                const p = catalog.get(i.productId);
                if (!p) return null;
                return (
                  <li key={i.key} className="flex gap-3 py-4">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-pig-soft">
                      <Image src={p.imagen} alt="" fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-2">
                        <b className="leading-tight">{p.nombre}</b>
                        <b className="shrink-0">{clp(lineTotal(i, catalog, ops))}</b>
                      </div>
                      {p.tamanos.length > 1 && <p className="text-sm text-muted">{p.tamanos[i.sizeIndex].nombre}</p>}
                      {resumenIngredientes(i.ingredientesPorPizza ?? []).map((pizza, index) => (
                        <p key={index} className="text-sm text-muted">{pizza}</p>
                      ))}
                      {i.note && <p className="text-sm text-muted">{i.note}</p>}
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex items-center gap-1 rounded-full bg-cream p-0.5">
                          <button type="button" onClick={() => changeQty(i.key, -1)} className="grid size-8 place-items-center rounded-full bg-white text-ink shadow-sm ring-1 ring-black/5 transition hover:bg-brand hover:text-white active:scale-90" aria-label={`Quitar uno de ${p.nombre}`}>
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-6 text-center font-extrabold">{i.qty}</span>
                          <button type="button" onClick={() => changeQty(i.key, 1)} className="grid size-8 place-items-center rounded-full bg-white text-ink shadow-sm ring-1 ring-black/5 transition hover:bg-brand hover:text-white active:scale-90" aria-label={`Agregar uno de ${p.nombre}`}>
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <button type="button" onClick={() => remove(i.key)} className="ml-auto grid size-9 place-items-center rounded-full text-muted transition hover:bg-red/10 hover:text-red active:scale-90" aria-label={`Eliminar ${p.nombre}`}>
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <fieldset className="mt-4">
              <legend className="mb-2 font-display text-xl font-extrabold">¿Cómo lo quieres?</legend>
              <div className="grid grid-cols-2 gap-2">
                {([
                  { v: "delivery", label: "Despacho", Icon: Bike },
                  { v: "retiro", label: "Retiro", Icon: Store },
                ] as const).map(({ v, label, Icon }) => (
                  <label
                    key={v}
                    className={clsx(
                      "flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 py-3 font-bold transition",
                      data.tipo === v ? "border-brand bg-brand/5 text-brand" : "border-line hover:border-pig hover:bg-cream/60",
                    )}
                  >
                    <input type="radio" name="tipo" value={v} checked={data.tipo === v} onChange={() => updateFulfillment({ tipo: v })} className="sr-only" />
                    <Icon className="size-5" /> {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-4 grid gap-3">
              <label className="text-sm font-bold">
                Nombre *
                <input required autoComplete="name" value={data.nombre} onChange={(e) => set("nombre", e.target.value)} className={field} />
              </label>
              <label className="text-sm font-bold">
                Teléfono *
                <input required type="tel" autoComplete="tel" placeholder="+56 9 …" value={data.telefono} onChange={(e) => set("telefono", e.target.value)} className={field} />
              </label>
              {isDel && (
                <>
                  <label className="text-sm font-bold">
                    Dirección *
                    <input required pattern={String.raw`.*\S.*`} autoComplete="street-address" placeholder="Calle, número, depto" value={data.direccion} onChange={(e) => updateFulfillment({ direccion: e.target.value })} className={field} />
                  </label>
                  <label className="text-sm font-bold">
                    Comuna *
                    <select required value={data.comuna} onChange={(e) => updateFulfillment({ comuna: e.target.value })} className={select}>
                      {ops.comunas.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              {!isDel && <p className="rounded-2xl bg-cream p-3 text-sm">Retiras en <b>{ops.calle}, {ops.comuna}</b>. Te avisamos por WhatsApp cuando esté lista.</p>}
              <label className="text-sm font-bold">
                Medio de pago
                <select value={data.pago} onChange={(e) => set("pago", e.target.value)} className={select}>
                  {ops.pagos.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-bold">
                Comentarios
                <textarea rows={2} placeholder="Ej: tocar el timbre, sin cebolla…" value={data.comentario} onChange={(e) => set("comentario", e.target.value)} className={field} />
              </label>
            </div>
          </div>

          <div className="border-t border-line bg-white px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
            <div className="space-y-1 text-sm">
              <p className="flex justify-between"><span>Subtotal</span><span>{clp(subtotal)}</span></p>
              {isDel && <p className="flex justify-between"><span>Despacho</span><span>{del.label}</span></p>}
              {extrasPendientes > 0 && <p className="flex justify-between gap-2"><span>Ingredientes extra ({extrasPendientes})</span><span>Por confirmar</span></p>}
              <p className="flex justify-between pt-1 font-display text-2xl font-extrabold">
                <span>{extrasPendientes || del.pendiente ? "Total parcial" : "Total"}</span>
                <span>{clp(subtotal + del.costo)}{del.pendiente && <small className="ml-1 font-sans text-xs text-muted">+ despacho</small>}</span>
              </p>
            </div>
            {error && <p role="alert" className="mt-2 text-sm font-bold text-red">{error}</p>}
            {receipt ? (
              <div className="mt-3">
                <p role="status" className="mb-2 text-sm font-bold">Pedido {receipt.code} registrado. Envíalo para que Pigzas lo confirme.</p>
                <a href={receipt.whatsapp} target="_blank" rel="noopener" className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-wa-dark px-3 py-3 font-extrabold text-white">
                  <WhatsAppIcon className="size-5" /> Abrir WhatsApp
                </a>
                <button type="button" className="mt-2 text-sm font-bold text-brand underline" onClick={() => setReceipt(null)}>Volver al resumen</button>
              </div>
            ) : (
              <>
                <button disabled={busy} type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-wa-dark px-3 py-3 font-extrabold text-white transition hover:brightness-105 disabled:opacity-60">
                  <WhatsAppIcon className="size-6 shrink-0" /> {busy ? "Registrando…" : checkout ? "Registrar pedido" : "Enviar pedido por WhatsApp"}
                </button>
                <p className={clsx("mt-2 text-center text-xs", sent ? "font-bold text-wa-dark" : "text-muted")}>
                  {sent ? "¡Listo! Revisa WhatsApp y presiona enviar 🐷" : "Te confirmamos el pedido y el tiempo de entrega por WhatsApp."}
                </p>
              </>
            )}
          </div>
        </form>
      )}
    </Sheet>
  );
}
