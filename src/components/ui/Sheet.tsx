"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";
import { X } from "lucide-react";

/**
 * Panel accesible: en móvil sube desde abajo (bottom sheet), en escritorio es
 * un modal centrado ("center") o un cajón lateral ("side").
 */
export function Sheet({
  open,
  onClose,
  label,
  variant = "center",
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  variant?: "center" | "side";
  children: React.ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<Element | null>(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // el foco va al panel (no a un botón) para que el lector de pantalla lo anuncie sin resaltar nada
    const t = setTimeout(() => (panel.current?.querySelector<HTMLElement>("[data-autofocus]") ?? panel.current)?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      (lastFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  return (
    <div
      className={clsx("fixed inset-0 z-[60]", !open && "transition-[visibility] duration-300", open ? "visible" : "invisible")}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={clsx("absolute inset-0 bg-ink/60 backdrop-blur-[2px] transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={clsx(
          "absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[1.75rem] bg-white shadow-pop outline-none transition-transform duration-300 ease-out",
          open ? "translate-y-0" : "translate-y-full",
          variant === "center" &&
            "sm:inset-auto sm:top-1/2 sm:left-1/2 sm:w-[min(520px,92vw)] sm:-translate-x-1/2 sm:rounded-[1.75rem] " +
              (open ? "sm:-translate-y-1/2 sm:scale-100" : "sm:translate-y-[-45%] sm:scale-95 sm:opacity-0"),
          variant === "side" &&
            "sm:inset-y-0 sm:right-0 sm:left-auto sm:max-h-none sm:w-[min(460px,100vw)] sm:rounded-none sm:rounded-l-[1.75rem] " +
              (open ? "sm:translate-x-0" : "sm:translate-x-full sm:translate-y-0"),
        )}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-12 shrink-0 rounded-full bg-black/15 sm:hidden" aria-hidden />
        <button
          onClick={onClose}
          className="group absolute top-3 right-3 z-20 grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow-md ring-1 ring-black/5 backdrop-blur transition hover:bg-ink hover:text-white active:scale-90"
          aria-label="Cerrar"
        >
          <X className="size-5 transition duration-300 group-hover:rotate-90" />
        </button>
        {children}
      </div>
    </div>
  );
}
