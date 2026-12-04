"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

const NOTICES = [
  { text: "Combo Pigzas Individual por $10.000", href: "#combos" },
  { text: "2x1 Familiar desde $16.990", href: "#promos" },
  { text: "Despacho a Puente Alto y La Florida", href: "#contacto" },
];

export function Ticker() {
  const [paused, setPaused] = useState(false);

  return (
    <aside aria-label="Avisos de Pigzas" className="relative flex min-h-10 items-stretch bg-cheese text-ink">
      <div className="notice-window scrollbar-none min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto">
        <div data-paused={paused || undefined} className="notice-track flex w-max animate-ticker motion-reduce:animate-none">
          {[false, true].map((copy) => (
            <div key={String(copy)} aria-hidden={copy || undefined} className={`notice-set flex shrink-0 justify-around ${copy ? "notice-copy motion-reduce:hidden" : ""}`}>
              {NOTICES.map((notice) => (
                <a
                  key={notice.href}
                  href={notice.href}
                  tabIndex={copy ? -1 : undefined}
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 px-6 text-xs font-extrabold whitespace-nowrap hover:underline focus-visible:-outline-offset-3 focus-visible:outline-ink sm:px-9 sm:text-sm"
                >
                  {notice.text} <ArrowRight className="size-3.5 shrink-0" aria-hidden />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-0 right-0">
        <button type="button" onClick={() => setPaused((value) => !value)} className="sr-only bg-cheese text-sm font-bold text-ink focus-visible:not-sr-only focus-visible:min-h-10 focus-visible:px-3 focus-visible:-outline-offset-3 focus-visible:outline-ink motion-reduce:hidden">
          {paused ? "Reanudar avisos" : "Pausar avisos"}
        </button>
      </div>
    </aside>
  );
}
