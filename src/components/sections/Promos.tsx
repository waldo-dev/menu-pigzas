"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { productosDisponibles } from "@/data/menu";
import { clp, descuento } from "@/lib/format";
import { useStore } from "@/components/store/StoreProvider";
import { ProductCard } from "@/components/menu/ProductCard";

export function Promos() {
  const { openProduct } = useStore();
  const promos = productosDisponibles.filter((p) => p.categoria === "promos");
  if (!promos.length) return null;
  const [destacada, ...resto] = promos;
  const off = destacada.precioAntes ? descuento(destacada.precioAntes, destacada.tamanos[0].precio) : 0;

  return (
    <section id="promos" className="scroll-mt-[72px] bg-cream pt-20" aria-labelledby="promos-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-bold tracking-widest text-red uppercase">Promos de la semana</p>
            <h2 id="promos-title" className="mt-2 text-4xl font-extrabold sm:text-5xl">
              Más Pigza, menos luca 🔥
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {/* Promo destacada */}
          <button
            onClick={() => openProduct(destacada.id)}
            className="group relative grid overflow-hidden rounded-[2rem] bg-red text-left text-white shadow-pop sm:grid-cols-[1.1fr_1fr]"
          >
            <div aria-hidden className="absolute -top-24 -left-24 size-72 rounded-full bg-white/10" />
            <div aria-hidden className="absolute -right-10 -bottom-28 size-72 rounded-full bg-cheese/25" />
            <div className="relative z-10 flex flex-col justify-center p-7 sm:p-9">
              <span className="w-fit rounded-full bg-cheese px-3 py-1 text-sm font-extrabold text-ink">
                {destacada.etiqueta ?? "Promo"} {off > 0 && `· -${off}%`}
              </span>
              <h3 className="mt-4 text-5xl font-black sm:text-6xl">{destacada.nombre}</h3>
              <p className="mt-3 max-w-sm text-white/85">{destacada.descripcion}</p>
              <div className="mt-6 flex items-end gap-3">
                {destacada.precioAntes && <s className="text-lg text-white/60">{clp(destacada.precioAntes)}</s>}
                <span className="font-display text-4xl font-black">
                  <small className="mr-1 font-sans text-sm font-semibold opacity-80">desde</small>
                  {clp(destacada.tamanos[0].precio)}
                </span>
              </div>
              <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 font-extrabold text-red transition group-hover:gap-3">
                Lo quiero <ArrowRight className="size-5" />
              </span>
            </div>
            <div className="relative min-h-56">
              <Image
                src={destacada.imagenDestacada ?? destacada.imagen}
                alt=""
                fill
                sizes="(min-width: 1024px) 400px, 90vw"
                className="object-contain p-4 transition duration-500 group-hover:scale-105 group-hover:rotate-2"
              />
            </div>
          </button>

          <div className="grid gap-5">
            {resto.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
