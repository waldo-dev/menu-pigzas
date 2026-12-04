"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { clp } from "@/lib/format";
import type { Product } from "@/types/menu";
import { useStore } from "@/components/store/StoreProvider";
import { ProductBuilder } from "./ProductSheet";

const BUILDER_ID = "armador-pigza";

export function BuildYourOwn({ product: p }: { product: Product }) {
  const { productId, openProduct, closeProduct } = useStore();
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const restoreFocus = useRef(false);
  const [initialSize, setInitialSize] = useState(0);
  const expanded = productId === p.id;

  useEffect(() => {
    if (expanded || !restoreFocus.current) return;
    restoreFocus.current = false;
    triggers.current[initialSize]?.focus();
  }, [expanded, initialSize]);

  const close = () => {
    restoreFocus.current = true;
    closeProduct();
  };

  if (expanded) {
    return <ProductBuilder product={p} id={BUILDER_ID} initialSize={initialSize} onDone={close} />;
  }

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-white sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="relative aspect-[2/1] bg-pig-soft sm:aspect-auto sm:min-h-56">
        <Image fill src={p.imagen} alt="" sizes="(min-width: 640px) 52vw, 100vw" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-3 p-4 sm:p-5 lg:gap-4 lg:p-8">
        <h3 className="text-2xl font-extrabold text-grape sm:text-[1.75rem]">Elige tu tamaño</h3>
        <div className="grid gap-2 min-[360px]:grid-cols-2 lg:gap-3">
          {p.tamanos.map((size, index) => (
            <button
              key={size.nombre}
              ref={(button) => { triggers.current[index] = button; }}
              type="button"
              aria-label={`Armar mi Pigza ${size.nombre.toLowerCase()}, ${clp(size.precio)}`}
              onClick={() => {
                setInitialSize(index);
                openProduct(p.id);
              }}
              className="site-anchor group flex min-h-20 items-center justify-between gap-2 rounded-xl border border-brand/20 bg-brand-soft px-3 py-2.5 text-left text-grape transition hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:px-4"
            >
              <span>
                <span className="block text-sm font-extrabold">{size.nombre}</span>
                <b className="block font-display text-xl leading-tight tabular-nums sm:text-2xl">{clp(size.precio)}</b>
              </span>
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
