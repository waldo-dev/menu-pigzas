"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/components/store/StoreProvider";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { waLink } from "@/lib/whatsapp";

const NAV = [
  { href: "#menu", label: "Menú" },
  { href: "#promos", label: "Promos" },
  { href: "#eventos", label: "Eventos" },
  { href: "#comunidad", label: "Comunidad" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  const { count, setCartOpen, lastAdded } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "sticky top-0 z-40 transition-[background,box-shadow] duration-300",
        scrolled ? "bg-cream/90 shadow-[0_6px_24px_-12px_rgb(36_22_15/0.25)] backdrop-blur-md" : "bg-cream",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="shrink-0 transition hover:-rotate-3 hover:scale-105" aria-label="Pigzas Pizzería, inicio">
          <Image src="/logo.png" alt="Pigzas Pizzería" width={72} height={60} loading="eager" className="h-[52px] w-auto" />
        </Link>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="rounded-full px-3.5 py-2 font-bold text-ink/80 transition hover:bg-pig-soft hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <StatusBadge className="hidden sm:inline-flex" compact />
          <a
            href={waLink("¡Hola Pigzas! 🐷 Tengo una consulta")}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-2 rounded-full bg-wa px-4 py-2.5 font-bold text-white transition hover:bg-wa-dark md:inline-flex"
          >
            <WhatsAppIcon className="size-5" /> Escríbenos
          </a>
          <button
            onClick={() => setCartOpen(true)}
            className="relative grid size-12 place-items-center rounded-full bg-ink text-white transition hover:scale-105 active:scale-95"
            aria-label={`Abrir pedido (${count} ${count === 1 ? "producto" : "productos"})`}
          >
            <ShoppingBag className="size-5" key={lastAdded?.n} />
            {count > 0 && (
              <span
                key={`c${lastAdded?.n}`}
                className="absolute -top-1 -right-1 grid h-6 min-w-6 animate-pop place-items-center rounded-full border-2 border-cream bg-cheese px-1 text-xs font-black text-ink"
              >
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-12 place-items-center rounded-full text-ink transition hover:bg-ink/5 active:scale-90 lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <div inert={!open} className={clsx("overflow-hidden border-t border-line bg-cream transition-[max-height] duration-300 lg:hidden", open ? "max-h-96" : "max-h-0 border-transparent")}>
        <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2" aria-label="Móvil">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-3.5 text-lg font-bold transition last:border-0 hover:text-brand active:text-brand">
              {n.label}
            </a>
          ))}
          <div className="py-3">
            <StatusBadge />
          </div>
        </nav>
      </div>
    </header>
  );
}
