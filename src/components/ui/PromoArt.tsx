import clsx from "clsx";
import type { Product } from "@/types/menu";

/**
 * Arte tipográfico de una promo (estilo afiche Pigzas: negro + morado + blanco).
 * Se usa mientras la promo no tiene foto en public/img/productos.
 */
export function PromoArt({ product: p, className, size = "md" }: { product: Product; className?: string; size?: "md" | "lg" }) {
  const grande = p.arte?.grande ?? "Promo";
  const chico = p.arte?.chico ?? p.nombre;
  return (
    <div
      className={clsx(
        "isolate grid place-items-center overflow-hidden bg-black text-center text-white",
        className ?? "relative",
      )}
      aria-hidden
    >
      {/* brillo morado + puntos */}
      <div className="absolute -inset-1/4 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgb(149_6_184/0.75),transparent_60%)]" />
      <div className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(rgb(255_255_255/0.5)_1px,transparent_1.5px)] [background-size:18px_18px]" />
      <div className="px-4">
        <span
          className={clsx(
            "block font-display leading-[0.85] font-black tracking-tight [text-shadow:4px_4px_0_var(--color-brand-dark)]",
            size === "lg" ? "text-[7.5rem] sm:text-[9rem]" : grande.length > 3 ? "text-6xl" : "text-[5.5rem]",
          )}
        >
          {grande}
        </span>
        <span className={clsx("mt-2 inline-block rounded-full bg-white px-3 py-1 font-extrabold text-brand", size === "lg" ? "text-lg" : "text-sm")}>
          {chico}
        </span>
      </div>
    </div>
  );
}
