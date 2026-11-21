"use client";

import { FotoViva } from "@/components/motion/FotoViva";
import { useState } from "react";
import clsx from "clsx";
import { Check, Minus, Plus } from "lucide-react";
import { INGREDIENTES, productoPorId } from "@/data/menu";
import { clp } from "@/lib/format";
import type { Product } from "@/types/menu";
import { useStore } from "@/components/store/StoreProvider";
import { Sheet } from "@/components/ui/Sheet";
import { PromoArt } from "@/components/ui/PromoArt";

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
  const max = p.armable?.max ?? 0;
  const nPizzas = p.armable ? (p.armable.pizzas ?? 1) : 0;
  /** ingredientes elegidos por cada pizza */
  const [ingr, setIngr] = useState<string[][]>(() => Array.from({ length: nPizzas }, () => []));

  const faltan = ingr.filter((g) => g.length === 0).length;
  const needsIngr = !!p.armable && faltan > 0;
  const total = p.tamanos[size].precio * qty;

  const toggle = (pi: number, g: string) =>
    setIngr((all) =>
      all.map((cur, i) => (i !== pi ? cur : cur.includes(g) ? cur.filter((x) => x !== g) : cur.length < max ? [...cur, g] : cur)),
    );

  const submit = () => {
    const ingrNote = nPizzas > 1 ? ingr.map((g, i) => `Pizza ${i + 1}: ${g.join(" + ")}`).join(" | ") : (ingr[0] ?? []).join(" + ");
    const fullNote = [ingrNote, note.trim()].filter(Boolean).join(" · ");
    add(p.id, size, qty, fullNote);
    closeProduct();
  };

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="relative aspect-[16/10] bg-pig-soft">
          {p.categoria === "promos" && !p.tieneFoto ? (
            <PromoArt product={p} size="lg" className="absolute inset-0" />
          ) : (
            <FotoViva id={p.id} src={p.imagen} alt={p.nombre} sizes="520px" />
          )}
          {p.imagenReferencial && (
            <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur">
              Imagen referencial
            </span>
          )}
        </div>
        <div className="p-5 sm:p-6">
          {p.etiqueta && <span className="rounded-full bg-cheese px-2.5 py-1 text-xs font-extrabold">{p.etiqueta}</span>}
          <h2 className="mt-2 text-3xl font-extrabold">{p.nombre}</h2>
          <p className="mt-1.5 text-muted">{p.descripcion}</p>
          {p.incluye && (
            <ul className="mt-4 grid gap-1.5 rounded-2xl bg-brand-soft p-4 text-sm font-semibold">
              {p.incluye.map((i) => (
                <li key={i} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" /> {i}
                </li>
              ))}
            </ul>
          )}

          {p.tamanos.length > 1 && (
            <fieldset className="mt-6">
              <legend className="mb-2 font-display text-lg font-extrabold">{p.categoria === "promos" ? "Elige una opción" : "Elige el tamaño"}</legend>
              <div className="grid gap-2">
                {p.tamanos.map((t, i) => (
                  <label
                    key={t.nombre}
                    className={clsx(
                      "flex cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 font-bold transition",
                      size === i ? "border-brand bg-brand/5" : "border-line hover:border-pig",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <input type="radio" name="size" className="sr-only" checked={size === i} onChange={() => setSize(i)} />
                      <span className={clsx("grid size-5 place-items-center rounded-full border-2", size === i ? "border-brand bg-brand" : "border-line")}>
                        {size === i && <span className="size-2 rounded-full bg-white" />}
                      </span>
                      {t.nombre}
                    </span>
                    <span className="text-brand">{clp(t.precio)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {p.armable &&
            ingr.map((sel, pi) => (
              <fieldset key={pi} className="mt-6">
                <legend className="mb-2 flex w-full items-baseline justify-between font-display text-lg font-extrabold">
                  {nPizzas > 1 ? `Pizza ${pi + 1}: elige ${max} ingredientes` : `Elige ${max} ingredientes`}
                  <span className={clsx("ml-2 rounded-full px-2 py-0.5 font-sans text-sm", sel.length === max ? "bg-brand text-white" : "bg-brand-soft text-brand")}>
                    {sel.length}/{max}
                  </span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {INGREDIENTES.map((g) => {
                    const on = sel.includes(g);
                    const disabled = !on && sel.length >= max;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => toggle(pi, g)}
                        disabled={disabled}
                        aria-pressed={on}
                        className={clsx(
                          "inline-flex items-center gap-1 rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition",
                          on ? "border-brand bg-brand text-white" : "border-line hover:border-brand/40",
                          disabled && "cursor-not-allowed opacity-40",
                        )}
                      >
                        {on && <Check className="size-4" />} {g}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}

          <label className="mt-6 block">
            <span className="font-display text-lg font-extrabold">Comentario <span className="font-sans text-sm font-semibold text-muted">(opcional)</span></span>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={120}
              placeholder="Ej: sin aceitunas, bien cocida, sabor de bebida…"
              className="mt-2 w-full rounded-2xl border-2 border-line px-4 py-3 outline-none transition placeholder:text-muted/70 hover:border-pig/60 focus:border-brand focus:ring-4 focus:ring-brand/10"
            />
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-line bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
        <div className="flex shrink-0 items-center gap-1 rounded-full bg-cream p-1">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} className="grid size-10 place-items-center rounded-full bg-white text-ink shadow-sm ring-1 ring-black/5 transition hover:bg-brand hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-35" aria-label="Menos">
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center text-lg font-extrabold" aria-live="polite">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(20, q + 1))} disabled={qty >= 20} className="grid size-10 place-items-center rounded-full bg-white text-ink shadow-sm ring-1 ring-black/5 transition hover:bg-brand hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-35" aria-label="Más">
            <Plus className="size-4" />
          </button>
        </div>
        <button
          onClick={submit}
          disabled={needsIngr}
          className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-3xl bg-brand px-3 py-3 text-base sm:flex-row sm:justify-between sm:gap-2 sm:rounded-full sm:px-6 sm:py-3.5 sm:text-lg font-extrabold text-white shadow-[0_5px_0_var(--color-brand-dark)] transition hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_7px_0_#4a025c] active:translate-y-1 active:shadow-none disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-muted/50 disabled:shadow-none"
        >
          {needsIngr ? (
            <span className="w-full text-center text-base">{nPizzas > 1 ? `Faltan ingredientes en ${faltan} pizza${faltan > 1 ? "s" : ""}` : "Elige tus ingredientes"}</span>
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
