"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { clp } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { useStore } from "@/components/store/StoreProvider";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Barra inferior en móvil, botón flotante de WhatsApp y aviso de "agregado". */
export function FloatingActions() {
  const { count, subtotal, setCartOpen, lastAdded, storefront } = useStore();
  // El aviso se muestra para el último producto agregado hasta que pasa el tiempo
  const [dismissed, setDismissed] = useState(0);
  const toast = lastAdded && lastAdded.n !== dismissed ? lastAdded.name : null;

  useEffect(() => {
    if (!lastAdded) return;
    const t = setTimeout(() => setDismissed(lastAdded.n), 2200);
    return () => clearTimeout(t);
  }, [lastAdded]);

  return (
    <>
      {/* Aviso */}
      <div
        role="status"
        aria-live="polite"
        className={clsx(
          "fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-5 py-3 font-bold whitespace-nowrap text-white shadow-pop transition duration-300 md:bottom-8",
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <CheckCircle2 className="size-5 text-wa" /> {toast} agregado
      </div>

      {/* WhatsApp flotante (escritorio, o móvil sin carrito) */}
      <a
        href={waLink("¡Hola Pigzas! 🐷 Tengo una consulta", storefront.operations.whatsapp)}
        target="_blank"
        rel="noopener"
        aria-label="Escríbenos por WhatsApp"
        className={clsx(
          "fixed right-4 bottom-4 z-40 grid size-16 place-items-center rounded-full bg-wa text-white shadow-[0_10px_30px_-5px_rgb(37_211_102/0.6)] transition hover:scale-105 md:right-6 md:bottom-6",
          count > 0 && "max-md:hidden",
        )}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-wa opacity-25" aria-hidden />
        <WhatsAppIcon className="relative size-8" />
      </a>

      {/* Barra de pedido en móvil */}
      <div
        className={clsx(
          "fixed inset-x-0 bottom-0 z-40 p-3 transition duration-300 md:hidden",
          count > 0 ? "translate-y-0" : "pointer-events-none translate-y-full",
        )}
      >
        <button
          onClick={() => setCartOpen(true)}
          className="flex w-full items-center justify-between rounded-2xl bg-brand px-5 py-4 font-extrabold text-white shadow-pop transition active:scale-[0.98] active:bg-brand-dark"
        >
          <span className="flex items-center gap-2">
            <span className="relative">
              <ShoppingBag className="size-6" />
              <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-cheese text-[11px] text-ink">{count}</span>
            </span>
            Ver mi pedido
          </span>
          <span>{clp(subtotal)}</span>
        </button>
      </div>
    </>
  );
}
