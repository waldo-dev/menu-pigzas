import { ChevronDown } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { waLink } from "@/lib/whatsapp";

export function Faq({ entries, phone }: { entries: { q: string; a: string }[]; phone: string }) {
  return (
    <section className="bg-cream pb-24" aria-labelledby="faq-title">
      <div className="store-wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 id="faq-title" className="mt-3 text-[2.6rem] font-extrabold sm:text-5xl">
            ¿Tienes <span className="text-brand">dudas</span>?
          </h2>
          <p className="mt-4 max-w-sm text-lg text-muted">Lo que más nos preguntan. Si no está acá, escríbenos y te respondemos al tiro.</p>
          <a
            href={waLink("¡Hola Pigzas! 🐷 Tengo una pregunta", phone)}
            target="_blank"
            rel="noopener"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-wa"
          >
            <WhatsAppIcon className="size-5" /> Preguntar por WhatsApp
          </a>
        </div>
        <div className="divide-y divide-line overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-black/[0.04]">
          {entries.map((f, i) => (
            <details key={f.q} data-reveal style={{ "--d": `${i * 50}ms` } as React.CSSProperties} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-display text-lg font-extrabold transition hover:bg-cream/60 sm:px-7 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition group-open:rotate-180 group-open:bg-brand group-open:text-white">
                  <ChevronDown className="size-5" />
                </span>
              </summary>
              <p className="-mt-1 px-5 pb-6 text-pretty text-muted sm:px-7">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
