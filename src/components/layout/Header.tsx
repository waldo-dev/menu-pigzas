"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin, ShoppingBag } from "lucide-react";
import { CARTA } from "@/data/menu";
import { useStore } from "@/components/store/StoreProvider";
import { DeliveryForm } from "@/components/cart/DeliveryForm";
import { Sheet } from "@/components/ui/Sheet";
import { Ticker } from "@/components/sections/Ticker";

const NAV_ORDER = ["combos", "promos", "acompanamientos", "arma", "favoritas", "bebidas"];
const NAV_ITEMS = NAV_ORDER.flatMap((id) => CARTA.filter((item) => item.id === id));

export function Header({ linkToHome = false }: { linkToHome?: boolean }) {
  const { count, setCartOpen, fulfillment } = useStore();
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const needsAddress = fulfillment.tipo === "delivery" && !fulfillment.direccion;
  const addressLabel = fulfillment.tipo === "retiro"
    ? "Retiro en local"
    : fulfillment.direccion || "Ingresa tu dirección";
  const closeDelivery = () => setDeliveryOpen(false);

  return (
    <>
      {!linkToHome && <Ticker />}
      <header className="sticky top-0 z-40 border-b border-line bg-white text-ink">
        <div className="store-wrap flex flex-wrap items-center gap-x-2 lg:flex-nowrap lg:gap-4">
          <a href={linkToHome ? "/" : "#inicio"} aria-label="Pigzas, inicio" className="flex h-16 shrink-0 items-center lg:h-[76px]">
            <Image src="/logo.png" alt="Pigzas Pizzería" width={72} height={60} loading="eager" className="h-12 w-auto lg:h-14" />
          </a>
          <nav aria-label="Carta" className="store-header-nav scrollbar-none order-last flex min-w-0 gap-1 overflow-x-auto border-t border-line lg:order-none lg:border-0">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`${linkToHome ? "/" : ""}#${item.anchor}`} className="inline-flex min-h-11 shrink-0 items-center rounded-lg px-2.5 text-sm font-extrabold whitespace-nowrap text-grape hover:bg-brand-soft hover:text-brand-dark focus-visible:-outline-offset-3 lg:px-2">
                {item.id === "promos" ? "Promos" : item.nombre}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2 lg:flex-none">
            <button
              type="button"
              onClick={() => setDeliveryOpen(true)}
              className="inline-flex min-h-11 min-w-0 items-center gap-1.5 rounded-lg border border-brand/25 bg-brand-soft px-2.5 text-left text-sm font-extrabold text-grape hover:border-brand hover:bg-[#f2dbff] sm:max-w-60 sm:px-3"
              aria-label={needsAddress ? addressLabel : `Cambiar entrega: ${addressLabel}`}
              aria-haspopup="dialog"
              title={addressLabel}
            >
              <MapPin className="size-4 shrink-0" />
              {needsAddress ? (
                <>
                  <span className="truncate min-[360px]:hidden">Tu dirección</span>
                  <span className="hidden truncate min-[360px]:inline">{addressLabel}</span>
                </>
              ) : <span className="truncate">{addressLabel}</span>}
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative grid size-11 shrink-0 place-items-center rounded-lg bg-brand text-white hover:bg-brand-dark"
              aria-label={`Abrir pedido (${count} ${count === 1 ? "producto" : "productos"})`}
            >
              <ShoppingBag className="size-5" />
              {count > 0 && <span className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-cheese px-1 text-xs font-black text-ink">{count}</span>}
            </button>
          </div>
        </div>
      </header>
      <Sheet open={deliveryOpen} onClose={closeDelivery} label="Dirección y retiro">
        {deliveryOpen && <DeliveryForm onDone={closeDelivery} />}
      </Sheet>
    </>
  );
}
