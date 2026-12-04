"use client";

import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useAutoSlide } from "@/components/motion/useAutoSlide";
import { useStore } from "@/components/store/StoreProvider";
import { productoPorId } from "@/data/menu";
import { clp } from "@/lib/format";

const BANNERS = [
  {
    productId: "combo-pigzas-10000",
    image: "/img/banners/combo-pigzas.webp",
    description: "Pizza personal de 2 ingredientes, 3 nuggets, 3 empanadas y 3 tutos de pollo crispy.",
    action: "Armar mi combo",
  },
  {
    productId: "2x1-familiar",
    image: "/img/banners/2x1-familiar.webp",
    description: "Dos pizzas familiares a la piedra, cada una con 2 ingredientes a elección.",
    action: "Armar mi 2x1",
  },
] as const;

const controlStyle = "grid size-11 shrink-0 place-items-center rounded-lg border border-line bg-white text-grape hover:border-brand hover:bg-brand-soft focus-visible:outline-brand";

export function Hero() {
  const slides = useAutoSlide(BANNERS.length, 8000);
  const { openProduct } = useStore();
  const banner = BANNERS[slides.index];
  const product = productoPorId.get(banner.productId);
  if (!product) return null;

  return (
    <section id="inicio" aria-label="Ofertas de Pigzas" aria-roledescription="carrusel" className="site-anchor" {...slides.interaction}>
      <h1 className="sr-only">Pigzas Pizzería · Pizzas a la piedra en Puente Alto</h1>
      <div className="grid overflow-hidden bg-grape text-white md:min-h-[clamp(19rem,31vw,40rem)] md:grid-cols-[46fr_54fr]">
        <div className="store-wrap min-w-0 py-5 md:flex md:flex-col md:items-start md:justify-center md:py-8">
          <h2 className="text-[2.4rem] leading-[.95] font-extrabold text-balance sm:text-[3.5rem] lg:text-[4.2rem]">{product.nombre}</h2>
          <p className="mt-2 font-display text-4xl leading-none font-extrabold text-cheese sm:text-5xl">
            {product.tamanos.length > 1 && <span className="mr-2 text-lg font-bold">Desde</span>}
            {clp(product.tamanos[0].precio)}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-snug text-white/95 sm:text-base">{banner.description}</p>
          <button
            type="button"
            onClick={() => openProduct(product.id)}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-cheese px-4 py-2.5 text-sm font-black text-ink hover:bg-[#ffd05e] focus-visible:outline-white sm:mt-5 sm:px-5 sm:text-base"
          >
            {banner.action} <ArrowRight className="size-4" />
          </button>
        </div>
        <div className="relative order-first aspect-[3/2] overflow-hidden bg-brand-dark md:order-none md:aspect-auto">
          {BANNERS.map((slide, i) => (
            <Image
              key={slide.image}
              src={slide.image}
              alt=""
              fill
              loading="eager"
              fetchPriority={i === 0 ? "high" : "low"}
              sizes="(min-width: 768px) 54vw, 100vw"
              className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${i === slides.index ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <span className="absolute right-2 bottom-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">Imagen referencial</span>
        </div>
      </div>
      <div role="group" aria-label="Controles del banner" className="store-wrap relative mt-2 flex items-center justify-end gap-2">
        <button type="button" onClick={() => slides.step(-1)} className={controlStyle} aria-label="Oferta anterior"><ChevronLeft className="size-5" /></button>
        <span className="min-w-10 text-center text-sm font-bold tabular-nums text-grape">{slides.index + 1} / {BANNERS.length}</span>
        <button type="button" onClick={() => slides.step(1)} className={controlStyle} aria-label="Siguiente oferta"><ChevronRight className="size-5" /></button>
        <div className="absolute top-0 left-[var(--store-gutter)]">
          <button type="button" onClick={slides.togglePause} className="sr-only rounded-lg border-line bg-white text-sm font-bold text-grape focus-visible:not-sr-only focus-visible:border focus-visible:px-3 focus-visible:py-2 motion-reduce:hidden">
            {slides.paused ? "Reanudar banner" : "Pausar banner"}
          </button>
        </div>
      </div>
    </section>
  );
}
