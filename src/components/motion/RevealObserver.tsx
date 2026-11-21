"use client";

import { useEffect } from "react";

/**
 * Un solo observador para toda la página: los elementos con `data-reveal` aparecen
 * (fade + subida) la primera vez que entran en pantalla. Sin JS, o con "reducir movimiento",
 * todo se muestra tal cual.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-shown", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const observe = (el: Element) => {
      if (!el.hasAttribute("data-shown")) io.observe(el);
    };
    document.querySelectorAll("[data-reveal]").forEach(observe);
    root.classList.add("reveal-ready");

    // contenido que aparece después (filtros del menú, búsqueda)
    const mo = new MutationObserver((muts) => {
      for (const m of muts)
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches("[data-reveal]")) observe(n);
          n.querySelectorAll("[data-reveal]").forEach(observe);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
  return null;
}
