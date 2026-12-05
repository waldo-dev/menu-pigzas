"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/store/StoreProvider";

export function Ticker() {
  const [paused, setPaused] = useState(false);
  const { storefront } = useStore();
  const notices = storefront.notices.filter((item) => item.href !== "#contacto" || storefront.sections.contact);
  if (!notices.length) return null;

  return (
    <aside aria-label="Avisos de Pigzas" className="relative flex min-h-10 items-stretch bg-cheese text-ink">
      <div className="notice-window scrollbar-none min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto">
        <div data-paused={paused || undefined} className="notice-track flex w-max animate-ticker motion-reduce:animate-none">
          {[false, true].map((copy) => (
            <div key={String(copy)} aria-hidden={copy || undefined} className={`notice-set flex shrink-0 justify-around ${copy ? "notice-copy motion-reduce:hidden" : ""}`}>
              {notices.map((notice, index) => (
                <a
                  key={`${index}-${notice.href}`}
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
