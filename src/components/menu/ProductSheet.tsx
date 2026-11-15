"use client";

import Image from "next/image";
import { useState } from "react";
import clsx from "clsx";
import { Check, Minus, Plus } from "lucide-react";
import { INGREDIENTES, productoPorId } from "@/data/menu";
import { clp } from "@/lib/format";
import type { Product } from "@/types/menu";
import { useStore } from "@/components/store/StoreProvider";
import { Sheet } from "@/components/ui/Sheet";

export function ProductSheet() {
  const { productId, closeProduct } = useStore();
  const product = productId ? productoPorId.get(productId) : undefined;
  return (
    <Sheet open={!!product} onClose={closeProduct} label={product?.nombre ?? "Producto"}>
      {/* `key` reinicia el formulario al cambiar de producto */}
      {product && <ProductForm key={product.id} product={product} />}
    </Sheet>
  );
}

function ProductForm({ product: p }: { product: Product }) {
  const { add, closeProduct } = useStore();
  const [size, setSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [ingr, setIngr] = useState<string[]>([]);

  const max = p.armable?.max ?? 0;
  const needsIngr = !!p.armable && ingr.length === 0;
  const total = p.tamanos[size].precio * qty;

  const toggle = (g: string) =>
    setIngr((cur) => (cur.includes(g) ? cur.filter((x) => x !== g) : cur.length < max ? [...cur, g] : cur));

  const submit = () => {
    const fullNote = [ingr.join(", "), note.trim()].filter(Boolean).join(" · ");
    add(p.id, size, qty, fullNote);
    closeProduct();
  };

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="relative aspect-[16/10] bg-pig-soft">
          <Image src={p.imagen} alt={p.nombre} fill sizes="520px" className="object-cover" />
        </div>
        <div className="p-5 sm:p-6">
          {p.etiqueta && <span className="rounded-full bg-cheese px-2.5 py-1 text-xs font-extrabold">{p.etiqueta}</span>}
          <h2 className="mt-2 text-3xl font-extrabold">{p.nombre}</h2>
          <p className="mt-1.5 text-muted">{p.descripcion}</p>

          {p.tamanos.length > 1 && (
            <fieldset className="mt-6">
              <legend className="mb-2 font-display text-lg font-extrabold">Elige el tamaño</legend>
              <div className="grid gap-2">
                {p.tamanos.map((t, i) => (
                  <label
                    key={t.nombre}
                    className={clsx(
                      "flex cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 font-bold transition",
                      size === i ? "border-red bg-red/5" : "border-line hover:border-pig",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <input type="radio" name="size" className="sr-only" checked={size === i} onChange={() => setSize(i)} />
                      <span className={clsx("grid size-5 place-items-center rounded-full border-2", size === i ? "border-red bg-red" : "border-line")}>
                        {size === i && <span className="size-2 rounded-full bg-white" />}
                      </span>
                      {t.nombre}
                    </span>
                    <span className="text-red">{clp(t.precio)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {p.armable && (
            <fieldset className="mt-6">
              <legend className="mb-2 flex w-full items-baseline justify-between font-display text-lg font-extrabold">
                Elige hasta {max} ingredientes
                <span className={clsx("ml-2 rounded-full px-2 py-0.5 font-sans text-sm", ingr.length === max ? "bg-red text-white" : "bg-pig-soft text-red")}>
                  {ingr.length}/{max}
                </span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {INGREDIENTES.map((g) => {
                  const on = ingr.includes(g);
                  const disabled = !on && ingr.length >= max;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => toggle(g)}
                      disabled={disabled}
                      aria-pressed={on}
                      className={clsx(
                        "inline-flex items-center gap-1 rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition",
                        on ? "border-red bg-red text-white" : "border-line hover:border-pig",
                        disabled && "cursor-not-allowed opacity-40",
                      )}
                    >
                      {on && <Check className="size-4" />} {g}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          <label className="mt-6 block">
            <span className="font-display text-lg font-extrabold">Comentario <span className="font-sans text-sm font-semibold text-muted">(opcional)</span></span>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={120}
              placeholder="Ej: sin aceitunas, bien cocida, sabor de bebida…"
              className="mt-2 w-full rounded-2xl border-2 border-line px-4 py-3 outline-none focus:border-pig"
            />
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-line bg-white p-4 sm:px-6">
        <div className="flex items-center gap-1 rounded-full bg-cream p-1">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-10 place-items-center rounded-full bg-white shadow-sm" aria-label="Menos">
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center text-lg font-extrabold" aria-live="polite">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid size-10 place-items-center rounded-full bg-white shadow-sm" aria-label="Más">
            <Plus className="size-4" />
          </button>
        </div>
        <button
          onClick={submit}
          disabled={needsIngr}
          className="flex flex-1 items-center justify-between gap-2 rounded-full bg-red px-6 py-3.5 text-lg font-extrabold text-white shadow-[0_5px_0_var(--color-red-dark)] transition active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:bg-muted/50 disabled:shadow-none"
        >
          {needsIngr ? (
            <span className="w-full text-center text-base">Elige al menos 1 ingrediente</span>
          ) : (
            <>
              <span>Agregar</span>
              <span>{clp(total)}</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
