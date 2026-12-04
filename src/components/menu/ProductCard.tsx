"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import type { Product } from "@/types/menu";
import { clp } from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";
import { PromoArt } from "@/components/ui/PromoArt";

export function ProductCard({ product: p, builderId }: { product: Product; builderId?: string }) {
  const { productId, openProduct, closeProduct } = useStore();
  const min = Math.min(...p.tamanos.map((t) => t.precio));
  const expanded = Boolean(builderId && productId === p.id);

  return (
    <article className="group relative grid min-w-0 grid-cols-[minmax(85px,32%)_1fr] overflow-hidden rounded-xl border border-line bg-white transition hover:border-brand/45 sm:grid-cols-1 sm:grid-rows-[auto_1fr]">
      <div className="relative min-h-28 overflow-hidden bg-brand-soft sm:aspect-[16/9]">
        {!p.tieneFoto && p.arte ? (
          <PromoArt product={p} className="absolute inset-0" />
        ) : (
          <Image fill src={p.imagen} alt="" sizes="(min-width: 1152px) 360px, (min-width: 640px) 46vw, 32vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.025]" />
        )}
      </div>
      <div className="flex min-w-0 flex-col px-3 py-3 sm:px-4 sm:py-4">
        {p.categoria === "promos" && p.etiqueta && <p className="mb-1 text-xs font-extrabold text-brand-dark">{p.etiqueta}</p>}
        <h3 className="text-xl leading-tight font-extrabold text-ink sm:text-2xl">{p.nombre}</h3>
        <p className="mt-1 flex-1 text-sm leading-snug text-muted">{p.descripcion}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-line pt-2.5">
          <p className="leading-none">
            {p.tamanos.length > 1 && <small className="mr-1 text-[11px] font-bold text-muted">Desde</small>}
            {p.precioAntes && <s className="mr-1 text-sm text-muted">{clp(p.precioAntes)}</s>}
            <b className="font-display text-xl tabular-nums text-ink sm:text-2xl">{clp(min)}</b>
          </p>
          <button
            type="button"
            id={`producto-${p.id}`}
            onClick={() => expanded ? closeProduct() : openProduct(p.id)}
            aria-label={`Ver ${p.nombre}`}
            aria-expanded={builderId ? expanded : undefined}
            aria-controls={expanded ? builderId : undefined}
            className="site-anchor inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand px-2.5 text-sm font-extrabold text-white hover:bg-brand-dark sm:px-3"
          >
            {!expanded && <Plus className="size-4" />} {expanded ? "Cerrar" : "Elegir"}
          </button>
        </div>
      </div>
    </article>
  );
}
