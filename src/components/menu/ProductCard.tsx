"use client";

import Image from "next/image";
import clsx from "clsx";
import { Camera, Plus } from "lucide-react";
import type { Product } from "@/types/menu";
import { clp, descuento } from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";

export function ProductCard({ product: p }: { product: Product }) {
  const { openProduct } = useStore();
  const min = Math.min(...p.tamanos.map((t) => t.precio));
  const off = p.precioAntes ? descuento(p.precioAntes, p.tamanos[0].precio) : 0;

  return (
    <article className="group relative flex overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03] transition duration-300 hover:-translate-y-1 hover:shadow-pop sm:flex-col">
      <button
        onClick={() => openProduct(p.id)}
        className="absolute inset-0 z-10 rounded-3xl"
        aria-label={`Ver ${p.nombre}, desde ${clp(min)}`}
      />
      <div className="relative aspect-square w-32 shrink-0 overflow-hidden bg-pig-soft sm:aspect-[4/3] sm:w-auto">
        <Image
          src={p.imagen}
          alt={p.nombre}
          fill
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 128px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1.5 sm:top-3 sm:left-3">
          {p.etiqueta && <span className="rounded-full bg-cheese px-2.5 py-1 text-xs font-extrabold text-ink shadow">{p.etiqueta}</span>}
        </div>
        {off > 0 && (
          <span className="absolute top-2 right-2 rounded-full bg-brand sm:top-3 sm:right-3 px-2.5 py-1 text-xs font-extrabold text-white shadow">-{off}%</span>
        )}
        {p.fotoReal && (
          <span className="absolute bottom-2 left-2 hidden items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur sm:inline-flex">
            <Camera className="size-3" /> Foto real
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-5">
        <h3 className="text-lg leading-tight font-extrabold sm:text-xl">{p.nombre}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-[13px] leading-snug text-muted sm:line-clamp-3 sm:text-sm">{p.descripcion}</p>
        <div className="mt-2 flex items-end justify-between gap-2 sm:mt-4">
          <div className="leading-tight">
            {p.precioAntes && <s className="block text-sm text-muted">{clp(p.precioAntes)}</s>}
            <span className="font-display text-xl font-extrabold text-brand sm:text-2xl">
              {p.tamanos.length > 1 && <small className="mr-1 font-sans text-xs font-semibold text-muted">desde</small>}
              {clp(min)}
            </span>
          </div>
          <span
            aria-hidden
            className={clsx(
              "grid size-10 shrink-0 place-items-center sm:size-11 rounded-full bg-brand text-white shadow-[0_4px_0_var(--color-brand-dark)] transition",
              "group-hover:rotate-90 group-hover:bg-brand-dark",
            )}
          >
            <Plus className="size-6" strokeWidth={3} />
          </span>
        </div>
      </div>
    </article>
  );
}
