"use client";

import Image from "next/image";
import { PizzaPreview } from "./PizzaPreview";
import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";
import { Check, Minus, Plus, X } from "lucide-react";
import { INGREDIENTES, productoPorId } from "@/data/menu";
import { clp } from "@/lib/format";
import type { Product } from "@/types/menu";
import { useStore } from "@/components/store/StoreProvider";
import { Sheet } from "@/components/ui/Sheet";
import { PromoArt } from "@/components/ui/PromoArt";
import { site } from "@/config/site";
import { costoExtras } from "@/lib/ingredientes";

export function ProductSheet() {
  const { productId, closeProduct } = useStore();
  const product = productId ? productoPorId.get(productId) : undefined;
  if (product?.armable) return null;
  return (
    <Sheet open={!!product} onClose={closeProduct} label={product?.nombre ?? "Producto"}>
      {/* `key` reinicia el formulario al cambiar de producto */}
      {product && <ProductForm key={product.id} product={product} onDone={closeProduct} />}
    </Sheet>
  );
}

export function ProductBuilder({
  product,
  id,
  initialSize = 0,
  onDone,
}: {
  product: Product;
  id: string;
  initialSize?: number;
  onDone: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    section.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);

  return (
    <section
      ref={section}
      id={id}
      className="pizza-builder mt-4 min-w-0 rounded-2xl border border-line bg-white text-ink"
      aria-labelledby={`${id}-title`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2 sm:px-6">
        <h3 ref={heading} id={`${id}-title`} tabIndex={-1} className="text-2xl leading-tight font-extrabold outline-none sm:text-3xl">
          {product.nombre}
        </h3>
        <button
          type="button"
          onClick={onDone}
          className="grid size-11 shrink-0 place-items-center rounded-full text-muted transition hover:bg-pig-soft hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
          aria-label="Cerrar armador"
        >
          <X className="size-5" />
        </button>
      </div>
      <ProductForm product={product} initialSize={initialSize} onDone={onDone} />
    </section>
  );
}

function ProductForm({ product: p, initialSize = 0, onDone }: { product: Product; initialSize?: number; onDone: () => void }) {
  const { add } = useStore();
  const sizeGroup = useId();
  const [size, setSize] = useState(initialSize);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [activePizza, setActivePizza] = useState(0);
  const [animating, setAnimating] = useState<string[]>([]);
  const incluidos = p.armable?.incluidos ?? 0;
  const nPizzas = p.armable ? (p.armable.pizzas ?? 1) : 0;
  /** ingredientes elegidos por cada pizza */
  const [ingr, setIngr] = useState<string[][]>(() => Array.from({ length: nPizzas }, () => []));
  const selected = ingr[activePizza] ?? [];

  const extras = costoExtras(ingr, incluidos);
  const total = (p.tamanos[size].precio + extras.costo) * qty;

  const toggle = (g: string) => {
    setAnimating((names) => selected.includes(g) ? names.filter((name) => name !== g) : [...names, g]);
    setIngr((all) =>
      all.map((cur, i) => i !== activePizza ? cur : cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g]),
    );
  };

  const submit = () => {
    add(p.id, size, qty, note, p.armable ? ingr : undefined);
    onDone();
  };

  return (
    <>
      <div className={clsx("min-h-0 flex-1", p.armable ? "grid items-start md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" : "overflow-y-auto overscroll-contain")}>
        {p.armable && (
          <div className="pizza-builder-stage z-10 flex min-w-0 flex-col items-center gap-1 overflow-hidden border-b border-line bg-pig-soft px-3 py-2 md:m-4 md:rounded-xl md:border-0 md:px-6 md:py-4">
            {nPizzas > 1 && (
              <div className="flex shrink-0 flex-wrap justify-center gap-2" role="group" aria-label="Pizza que estás armando">
                {ingr.map((selection, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={activePizza === i}
                    onClick={() => { setActivePizza(i); setAnimating([]); }}
                    className={clsx("relative z-10 min-h-11 rounded-full border px-3 text-sm font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand", activePizza === i ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand")}
                  >
                    Pizza {i + 1} <span className="ml-1 tabular-nums">· {selection.length}</span>
                  </button>
                ))}
              </div>
            )}
            <PizzaPreview key={activePizza} selected={selected} animating={animating} label={nPizzas > 1 ? `Pizza ${activePizza + 1}` : p.nombre} />
            <p className="shrink-0 text-xs font-semibold text-ink/75">Vista previa referencial</p>
          </div>
        )}
        <div className="min-w-0">
        {!p.armable && <div className="relative aspect-[16/10] bg-pig-soft">
          {p.categoria === "promos" && !p.tieneFoto ? (
            <PromoArt product={p} size="lg" className="absolute inset-0" />
          ) : (
            <Image src={p.imagen} alt={p.nombre} fill sizes="520px" className="object-cover" />
          )}
          {p.imagenReferencial && (
            <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur">
              Imagen referencial
            </span>
          )}
        </div>}
        <div className={p.armable ? "px-4 py-4 sm:px-6 md:py-5" : "p-5 sm:p-6"}>
          {!p.armable && (
            <>
              {p.etiqueta && <span className="rounded-full bg-cheese px-2.5 py-1 text-xs font-extrabold">{p.etiqueta}</span>}
              <h2 className="mt-2 text-3xl font-extrabold">{p.nombre}</h2>
              <p className="mt-1.5 text-muted">{p.descripcion}</p>
            </>
          )}

          {p.tamanos.length > 1 && (
            <fieldset className={p.armable ? "" : "mt-6"}>
              <legend className="mb-2 font-display text-lg font-extrabold">{p.categoria === "promos" || p.categoria === "combos" ? "Elige una opción" : "Elige el tamaño"}</legend>
              <div className={clsx("grid gap-2", p.armable && p.tamanos.length === 2 && "min-[360px]:grid-cols-2")}>
                {p.tamanos.map((t, i) => (
                  <label
                    key={t.nombre}
                    className={clsx(
                      p.armable
                        ? "flex min-h-11 cursor-pointer flex-wrap items-center justify-between gap-x-2 rounded-xl border px-3 py-2 text-sm font-bold transition"
                        : "flex cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 font-bold transition",
                      size === i ? "border-brand bg-brand/5" : "border-line hover:border-pig",
                      "has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/30",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <input type="radio" name={sizeGroup} className="sr-only" checked={size === i} onChange={() => setSize(i)} />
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

          {p.armable && (
              <fieldset className={p.tamanos.length > 1 ? "mt-5" : ""}>
                <legend className="mb-2 flex w-full items-baseline justify-between font-display text-lg font-extrabold">
                  {nPizzas > 1 ? `Ingredientes de la pizza ${activePizza + 1}` : "Elige tus ingredientes"}
                  <span className="ml-2 rounded-full bg-brand-soft px-2 py-0.5 font-sans text-sm text-brand" aria-label={`${selected.length} seleccionados`}>
                    {selected.length}
                  </span>
                </legend>
                <p className="mb-3 text-sm text-muted">{incluidos} incluidos por pizza. {site.precioIngredienteExtra == null ? "El local confirma el precio de los extras por WhatsApp." : `Cada extra cuesta ${clp(site.precioIngredienteExtra)}.`}</p>
                <div className="flex flex-wrap gap-2">
                  {INGREDIENTES.map((g) => {
                    const on = selected.includes(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => toggle(g)}
                        aria-pressed={on}
                        className={clsx(
                          "inline-flex min-h-11 items-center gap-1 rounded-full border px-3.5 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                          on ? "border-brand bg-brand text-white" : "border-line hover:border-brand/40",
                        )}
                      >
                        {on && <Check className="size-4" />} {g}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

          {p.incluye && (
            <ul className={clsx("mt-5 grid gap-1.5 text-sm font-semibold", !p.armable && "rounded-2xl bg-brand-soft p-4")}>
              {p.incluye.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" /> {item}
                </li>
              ))}
            </ul>
          )}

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
      </div>

      <div className={clsx(
        "flex shrink-0 items-center gap-3 border-t border-line bg-white p-4 sm:px-6",
        p.armable ? "flex-wrap justify-between rounded-b-2xl" : "pb-[max(1rem,env(safe-area-inset-bottom))]",
      )}>
        <div className="flex shrink-0 items-center gap-1 rounded-full bg-cream p-1">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-sm ring-1 ring-black/5 transition hover:bg-brand hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-35" aria-label="Menos">
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center text-lg font-extrabold" aria-live="polite">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(20, q + 1))} disabled={qty >= 20} className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-sm ring-1 ring-black/5 transition hover:bg-brand hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-35" aria-label="Más">
            <Plus className="size-4" />
          </button>
        </div>
        {p.armable ? (
          <div className="ml-auto flex flex-wrap items-center justify-end gap-x-3 gap-y-2 sm:gap-x-5">
            <p className="text-right leading-tight" aria-live="polite">
              <b className="block font-display text-xl tabular-nums">{clp(total)}</b>
              {extras.pendiente && <small className="text-muted">+ extras por confirmar</small>}
            </p>
            <button type="button" onClick={submit} className="min-h-11 rounded-full bg-brand px-4 py-2 text-sm font-extrabold whitespace-nowrap text-white transition hover:bg-brand-dark active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-5 sm:text-base">
              Agregar al pedido
            </button>
          </div>
        ) : <button
          onClick={submit}
          className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-3xl bg-brand px-3 py-3 text-base sm:flex-row sm:justify-between sm:gap-2 sm:rounded-full sm:px-6 sm:py-3.5 sm:text-lg font-extrabold text-white shadow-[0_5px_0_var(--color-brand-dark)] transition hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_7px_0_#4a025c] active:translate-y-1 active:shadow-none disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-muted/50 disabled:shadow-none"
        >
          <span>Agregar</span>
          <span className="text-center" aria-live="polite">{clp(total)}{extras.pendiente && <small className="ml-1 text-xs font-semibold">+ extras por confirmar</small>}</span>
        </button>}
      </div>
    </>
  );
}
