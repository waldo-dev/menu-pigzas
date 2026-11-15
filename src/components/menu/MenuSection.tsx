"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { CATEGORIAS, productosDisponibles } from "@/data/menu";
import { norm } from "@/lib/format";
import { ProductCard } from "./ProductCard";
import { BuildYourOwn } from "./BuildYourOwn";

const HEADER_H = 72;
const MENU_CATS = CATEGORIAS.filter((c) => c.id !== "promos");

export function MenuSection() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>(MENU_CATS[0].id);
  const [edges, setEdges] = useState({ prev: false, next: false });
  const [stuck, setStuck] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lockSpy = useRef(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const groups = useMemo(() => {
    const q = norm(query.trim());
    return MENU_CATS.map((c) => ({
      cat: c,
      items: productosDisponibles.filter(
        (p) => p.categoria === c.id && (!q || norm(`${p.nombre} ${p.descripcion}`).includes(q)),
      ),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  const offset = useCallback(() => HEADER_H + (barRef.current?.offsetHeight ?? 64) + 16, []);

  const updateEdges = useCallback(() => {
    const t = tabsRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setEdges({ prev: t.scrollLeft > 4, next: t.scrollLeft < max - 4 });
  }, []);

  // Centra la pestaña activa dentro de la barra (sin mover la página)
  useEffect(() => {
    const t = tabsRef.current;
    const el = t?.querySelector<HTMLElement>(`[data-cat="${active}"]`);
    if (!t || !el) return;
    t.scrollTo({ left: el.offsetLeft - (t.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  // Scroll-spy + detectar si la barra está pegada
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (barRef.current) setStuck(barRef.current.getBoundingClientRect().top <= HEADER_H + 1);
        if (lockSpy.current) return;
        const line = offset() + 40;
        let id = groups[0]?.cat.id;
        for (const g of groups) {
          const el = document.getElementById(`cat-${g.cat.id}`);
          if (el && el.getBoundingClientRect().top <= line) id = g.cat.id;
        }
        if (id) setActive(id);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateEdges);
    updateEdges();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateEdges);
    };
  }, [groups, offset, updateEdges]);

  const goTo = (id: string) => {
    const el = document.getElementById(`cat-${id}`);
    if (!el) return;
    setActive(id);
    // pausa el scroll-spy mientras dura el scroll suave (evita parpadeo de pestañas)
    lockSpy.current = true;
    clearTimeout(lockTimer.current);
    lockTimer.current = setTimeout(() => (lockSpy.current = false), 700);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset(), behavior: "smooth" });
  };

  const scrollTabs = (dir: 1 | -1) => tabsRef.current?.scrollBy({ left: dir * tabsRef.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <section id="menu" className="scroll-mt-[72px] bg-cream pt-20 pb-16" aria-labelledby="menu-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center font-bold tracking-widest text-brand uppercase">Nuestra carta</p>
        <h2 id="menu-title" className="mt-2 text-center text-4xl font-extrabold sm:text-5xl">
          Elige tu Pigza 🍕
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-muted">Toca cualquier producto para elegir tamaño, ingredientes y agregarlo a tu pedido.</p>
      </div>

      {/* Barra de categorías: pegajosa, de lado a lado */}
      <div
        ref={barRef}
        className={clsx(
          "sticky top-[72px] z-30 mt-10 transition-[box-shadow,background] duration-300",
          stuck ? "bg-cream/95 shadow-[0_10px_24px_-14px_rgb(36_22_15/0.3)] backdrop-blur-md" : "bg-cream",
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 sm:px-6 md:flex-row md:items-center md:gap-4">
          <div className="relative min-w-0 flex-1">
            <div
              ref={tabsRef}
              onScroll={updateEdges}
              className="scrollbar-none flex gap-2 overflow-x-auto overscroll-x-contain p-0.5"
              role="tablist"
              aria-label="Categorías"
            >
              {groups.map(({ cat }) => (
                <button
                  key={cat.id}
                  data-cat={cat.id}
                  role="tab"
                  aria-selected={active === cat.id}
                  onClick={() => goTo(cat.id)}
                  className={clsx(
                    "shrink-0 rounded-full border-2 px-4 py-2 font-bold whitespace-nowrap transition",
                    active === cat.id ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-pig",
                  )}
                >
                  <span aria-hidden>{cat.icono}</span> {cat.nombre}
                </button>
              ))}
            </div>
            {/* difuminado + flechas */}
            <div className={clsx("pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-cream to-transparent transition-opacity", edges.prev ? "opacity-100" : "opacity-0")} />
            <div className={clsx("pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-cream to-transparent transition-opacity", edges.next ? "opacity-100" : "opacity-0")} />
            <button
              onClick={() => scrollTabs(-1)}
              aria-label="Categorías anteriores"
              className={clsx("absolute top-1/2 -left-1 hidden size-9 -translate-y-1/2 place-items-center rounded-full bg-ink text-white shadow-lg transition md:grid", edges.prev ? "opacity-100" : "pointer-events-none opacity-0")}
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => scrollTabs(1)}
              aria-label="Más categorías"
              className={clsx("absolute top-1/2 -right-1 hidden size-9 -translate-y-1/2 place-items-center rounded-full bg-ink text-white shadow-lg transition md:grid", edges.next ? "opacity-100" : "pointer-events-none opacity-0")}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <label className="group flex items-center gap-2 rounded-full border-2 border-line bg-white px-4 py-2 transition focus-within:border-pig md:w-64 md:focus-within:w-80">
            <Search className="size-5 shrink-0 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar en el menú…"
              aria-label="Buscar en el menú"
              className="w-full min-w-0 bg-transparent outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Limpiar búsqueda" className="text-muted hover:text-ink">
                <X className="size-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        {groups.map(({ cat, items }) => (
          <div key={cat.id} id={`cat-${cat.id}`} className="mb-14 last:mb-0">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-3xl font-extrabold">
                  <span aria-hidden>{cat.icono}</span> {cat.nombre}
                </h3>
                {cat.descripcion && <p className="mt-1 text-muted">{cat.descripcion}</p>}
              </div>
            </div>
            {cat.id === "arma" && items.length === 1 ? (
              <BuildYourOwn product={items[0]} />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                {items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        ))}
        {groups.length === 0 && (
          <div className="rounded-3xl bg-white p-10 text-center shadow-card">
            <p className="text-5xl">🐽</p>
            <p className="mt-3 text-lg font-bold">No encontramos “{query}”</p>
            <p className="text-muted">Prueba con otro ingrediente o escríbenos por WhatsApp.</p>
          </div>
        )}
      </div>
    </section>
  );
}
