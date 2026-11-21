"use client";

import { FotoViva } from "@/components/motion/FotoViva";
import { ArrowRight } from "lucide-react";
import { INGREDIENTES } from "@/data/menu";
import { clp } from "@/lib/format";
import type { Product } from "@/types/menu";
import { useStore } from "@/components/store/StoreProvider";

/** Tarjeta ancha para "Arma tu Pigza": muestra ingredientes y tamaños de un vistazo. */
export function BuildYourOwn({ product: p }: { product: Product }) {
  const { openProduct } = useStore();
  return (
    <button
      data-reveal
      onClick={() => openProduct(p.id)}
      className="group grid w-full overflow-hidden rounded-[2rem] bg-white text-left shadow-card ring-1 ring-black/[0.03] transition hover:-translate-y-1 hover:shadow-pop md:grid-cols-[0.9fr_1.1fr]"
    >
      <div className="relative aspect-[4/3] bg-pig-soft md:aspect-auto md:min-h-80">
        <FotoViva id={p.id} src={p.imagen} alt={p.nombre} sizes="(min-width:768px) 480px, 100vw" className="transition duration-500 group-hover:scale-105" />
        {p.etiqueta && <span className="absolute top-4 left-4 rounded-full bg-cheese px-3 py-1 text-sm font-extrabold shadow">{p.etiqueta}</span>}
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <h3 className="text-3xl font-extrabold sm:text-4xl">{p.nombre} 🤤</h3>
        <p className="mt-2 text-muted">{p.descripcion}</p>
        <p className="mt-5 text-sm font-extrabold tracking-wide text-brand uppercase">Elige hasta {p.armable?.max} de estos:</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {INGREDIENTES.map((g) => (
            <li key={g} className="rounded-full border-2 border-line px-3 py-1 text-sm font-bold">{g}</li>
          ))}
        </ul>
        <div className="mt-6 grid grid-cols-2 gap-2 sm:max-w-sm">
          {p.tamanos.map((t) => (
            <div key={t.nombre} className="rounded-2xl bg-cream px-3 py-2 text-center">
              <span className="block text-xs font-bold text-muted">{t.nombre}</span>
              <b className="font-display text-lg text-brand">{clp(t.precio)}</b>
            </div>
          ))}
        </div>
        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-6 py-3 font-extrabold text-white shadow-[0_4px_0_var(--color-brand-dark)] transition group-hover:gap-3">
          Armar mi Pigza <ArrowRight className="size-5" />
        </span>
      </div>
    </button>
  );
}
