"use client";

import { FotoViva } from "@/components/motion/FotoViva";
import { Camera, Plus } from "lucide-react";
import type { Product } from "@/types/menu";
import { clp, descuento } from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";

export function ProductCard({ product: p, index = 0 }: { product: Product; index?: number }) {
  const { openProduct } = useStore();
  const min = Math.min(...p.tamanos.map((t) => t.precio));
  const off = p.precioAntes ? descuento(p.precioAntes, p.tamanos[0].precio) : 0;

  return (
    <article
      data-reveal
      style={{ "--d": `${(index % 3) * 80}ms` } as React.CSSProperties}
      className="group relative flex overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-black/[0.04] transition duration-300 hover:-translate-y-1.5 hover:shadow-pop hover:ring-brand/20 sm:flex-col"
    >
      <button
        onClick={() => openProduct(p.id)}
        className="absolute inset-0 z-10 rounded-[1.75rem]"
        aria-label={`Ver ${p.nombre}, desde ${clp(min)}`}
      />
      <div className="relative aspect-square w-32 shrink-0 overflow-hidden bg-coal sm:aspect-[4/3] sm:w-auto">
        <FotoViva
          id={p.id}
          src={p.imagen}
          alt={p.nombre}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 128px"
          className="transition duration-700 group-hover:scale-[1.06]"
        />
        {/* degradado inferior: integra la foto con la tarjeta */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-16 bg-gradient-to-t from-black/35 to-transparent sm:block" />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1.5 sm:top-3 sm:left-3">
          {p.etiqueta && (
            <span className="rounded-full bg-cheese px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-ink uppercase shadow sm:text-xs">
              {p.etiqueta}
            </span>
          )}
        </div>
        {off > 0 && (
          <span className="absolute top-2 right-2 rounded-full bg-brand px-2.5 py-1 text-xs font-extrabold text-white shadow sm:top-3 sm:right-3">
            -{off}%
          </span>
        )}
        {p.fotoReal && (
          <span className="absolute bottom-3 left-3 hidden items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur sm:inline-flex">
            <Camera className="size-3" /> Foto real
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <h3 className="text-lg leading-tight font-extrabold sm:text-[1.45rem]">{p.nombre}</h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-[13px] leading-snug text-muted sm:line-clamp-3 sm:text-[15px]">{p.descripcion}</p>
        <div className="mt-3 flex items-end justify-between gap-2 sm:mt-5 sm:border-t sm:border-line sm:pt-4">
          <div className="leading-none">
            {/* la línea "desde" siempre ocupa su lugar para que los precios queden alineados entre tarjetas */}
            <small
              aria-hidden={p.tamanos.length === 1}
              className={`mb-1 block text-[11px] font-bold tracking-wider text-muted uppercase ${p.tamanos.length > 1 ? "" : "invisible"}`}
            >
              desde
            </small>
            {p.precioAntes && <s className="mr-1.5 text-sm text-muted">{clp(p.precioAntes)}</s>}
            <span className="font-display text-xl font-extrabold text-ink sm:text-[1.7rem]">{clp(min)}</span>
          </div>
          <span
            aria-hidden
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-brand px-2.5 font-extrabold text-white shadow-[0_4px_0_var(--color-brand-dark)] transition group-hover:-translate-y-0.5 group-hover:bg-brand-dark sm:h-11 sm:px-4"
          >
            <Plus className="size-5 transition duration-300 group-hover:rotate-90" strokeWidth={3} />
            <span className="hidden sm:inline">Agregar</span>
          </span>
        </div>
      </div>
    </article>
  );
}
