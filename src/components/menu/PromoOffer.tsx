"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useStore } from "@/components/store/StoreProvider";
import { PromoArt } from "@/components/ui/PromoArt";
import { clp } from "@/lib/format";
import type { Product } from "@/types/menu";
import { ProductBuilder } from "./ProductSheet";

export function PromoOffer({ product }: { product: Product }) {
  const { openProduct } = useStore();
  const [building, setBuilding] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const builderId = `promo-armador-${product.id}`;
  const price = Math.min(...product.tamanos.map((size) => size.precio));

  return (
    <div className="mx-auto max-w-6xl">
      <section className="grid items-center gap-6 sm:grid-cols-2 sm:gap-10 lg:gap-14" aria-labelledby="promo-heading">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-soft sm:aspect-square">
          {!product.tieneFoto && product.arte ? <PromoArt product={product} className="absolute inset-0" /> : (
            <Image fill preload src={product.imagen} alt="" sizes="(min-width: 1200px) 550px, (min-width: 640px) 48vw, 94vw" className="object-cover" />
          )}
        </div>
        <div>
          <h1 id="promo-heading" className="text-4xl leading-none font-extrabold text-grape sm:text-5xl lg:text-6xl">{product.nombre}</h1>
          <p className="mt-4 text-lg leading-snug text-muted">{product.descripcion}</p>
          <p className="mt-5 text-2xl font-extrabold tabular-nums text-ink">
            {product.tamanos.length > 1 && <span className="mr-2 text-sm font-bold text-muted">Desde</span>}{clp(price)}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button ref={button} type="button" className="inline-flex min-h-11 items-center rounded-lg bg-brand px-5 font-extrabold text-white transition hover:bg-brand-dark active:scale-[.98]" aria-expanded={product.armable ? building : undefined} aria-controls={building ? builderId : undefined} onClick={() => product.armable ? setBuilding(!building) : openProduct(product.id)}>
              {building ? "Cerrar armador" : product.armable ? "Armar mi promo" : "Elegir promo"}
            </button>
            <Link href="/#menu" className="inline-flex min-h-11 items-center px-2 font-extrabold text-brand-dark underline-offset-4 hover:underline">Ver la carta</Link>
          </div>
        </div>
      </section>
      {building && <ProductBuilder id={builderId} product={product} onDone={() => { setBuilding(false); button.current?.focus(); }} />}
    </div>
  );
}
