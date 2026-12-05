"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { estadoLocal, type Estado } from "@/lib/horario";
import type { Operations } from "@/lib/storefront-schema";

/** Muestra "Abierto · cierra 22:30" o "Cerrado · abre hoy 13:00". Se calcula en el navegador. */
export function StatusBadge({ className, compact = false, hours }: { className?: string; compact?: boolean; hours?: Operations["horas"] }) {
  const [estado, setEstado] = useState<Estado | null>(null);

  useEffect(() => {
    const tick = () => setEstado(estadoLocal(new Date(), hours));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [hours]);

  if (!estado) {
    return <span className={clsx("inline-block h-7 w-24 animate-pulse rounded-full bg-black/5", className)} aria-hidden />;
  }

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold whitespace-nowrap",
        estado.abierto ? "bg-emerald-100 text-emerald-800" : "bg-brand/10 text-brand-dark",
        className,
      )}
    >
      <span className="relative flex size-2">
        {estado.abierto && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />}
        <span className={clsx("relative inline-flex size-2 rounded-full", estado.abierto ? "bg-emerald-500" : "bg-brand")} />
      </span>
      {estado.abierto ? "Abierto" : "Cerrado"}
      {!compact && <span className="font-semibold opacity-75">· {estado.detalle}</span>}
    </span>
  );
}
