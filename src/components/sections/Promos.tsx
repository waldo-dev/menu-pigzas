"use client";

import { FotoViva } from "@/components/motion/FotoViva";
import { ArrowRight, Check } from "lucide-react";
import { productosDisponibles } from "@/data/menu";
import { clp } from "@/lib/format";
import type { Product } from "@/types/menu";
import { PromoArt } from "@/components/ui/PromoArt";
import { useStore } from "@/components/store/StoreProvider";

const minPrice = (p: Product) => Math.min(...p.tamanos.map((t) => t.precio));

export function Promos() {
  const { openProduct } = useStore();
  const promos = productosDisponibles.filter((p) => p.categoria === "promos");
  if (!promos.length) return null;
  const [top, ...resto] = promos;

  return (
    <section id="promos" className="cheese-drip scroll-mt-[72px] bg-coal-grain pt-24 pb-20 text-cream" aria-labelledby="promos-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow eyebrow-dark">Promos Pigzas</p>
            <h2 id="promos-title" className="mt-3 text-[2.6rem] font-extrabold text-white sm:text-6xl">
              Más Pigza, <span className="text-cheese">menos luca</span>
            </h2>
          </div>
          <p className="max-w-sm text-cream/65 md:text-right">Precios oficiales de Pigzas. Todas las Pigzas llevan 2 ingredientes a elección.</p>
        </div>

        {/* Promo destacada */}
        <button
          data-reveal="zoom"
          onClick={() => openProduct(top.id)}
          className="group relative mt-10 grid w-full overflow-hidden rounded-[2rem] bg-black text-left ring-1 ring-white/10 transition hover:ring-brand md:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10">
            {top.etiqueta && <span className="w-fit rounded-full bg-cheese px-3 py-1 text-sm font-extrabold text-ink">{top.etiqueta}</span>}
            <h3 className="mt-4 text-6xl font-black text-white [text-shadow:3px_3px_0_var(--color-brand)] sm:text-7xl">{top.nombre}</h3>
            <p className="mt-3 max-w-md text-lg text-white/80">{top.descripcion}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {top.tamanos.map((t) => (
                <span key={t.nombre} className="rounded-2xl border border-brand/60 bg-brand/15 px-4 py-2">
                  <span className="block text-xs font-bold tracking-wide text-white/70 uppercase">{t.nombre}</span>
                  <b className="font-display text-3xl text-white">{clp(t.precio)}</b>
                </span>
              ))}
            </div>
            <span className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-lg font-extrabold text-white shadow-[0_5px_0_var(--color-brand-dark)] transition group-hover:gap-3">
              Pedir 2x1 <ArrowRight className="size-5" />
            </span>
          </div>
          <div className="relative min-h-72 md:min-h-full">
            {top.tieneFoto ? (
              <>
                <FotoViva
                  id={top.id}
                  src={top.imagen}
                  alt={top.nombre}
                  sizes="(min-width: 768px) 420px, 100vw"
                  className="transition duration-700 group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-transparent md:via-transparent" />
              </>
            ) : (
              <PromoArt product={top} size="lg" className="absolute inset-0" />
            )}
          </div>
        </button>

        {/* Resto de promos: carrusel en móvil, grilla en escritorio */}
        <ul className="scrollbar-none -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {resto.map((p, i) => (
            <li key={p.id} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <PromoCard product={p} onOpen={() => openProduct(p.id)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PromoCard({ product: p, onOpen }: { product: Product; onOpen: () => void }) {
  const min = minPrice(p);
  return (
    <button
      onClick={onOpen}
      className="group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-black text-left ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-brand"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {p.tieneFoto ? (
          <FotoViva id={p.id} src={p.imagen} alt={p.nombre} sizes="(min-width:1024px) 270px, (min-width:640px) 45vw, 78vw" className="transition duration-500 group-hover:scale-105" />
        ) : (
          <PromoArt product={p} className="absolute inset-0 transition duration-500 group-hover:scale-105" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-xl leading-tight font-extrabold text-white">{p.nombre}</h3>
        <p className="mt-1 font-display text-2xl font-black text-white">
          {p.tamanos.length > 1 && <small className="mr-1 font-sans text-xs font-bold text-white/60">desde</small>}
          <span className="rounded-lg bg-brand px-2 py-0.5">{clp(min)}</span>
        </p>
        {p.incluye && (
          <ul className="mt-2 flex-1 space-y-1 text-sm text-white/75">
            {p.incluye.map((i) => (
              <li key={i} className="flex gap-1.5">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" /> {i}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-brand py-2.5 font-extrabold text-white transition group-hover:bg-brand-dark">
          Lo quiero <ArrowRight className="size-4" />
        </span>
      </div>
    </button>
  );
}
