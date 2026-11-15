import { ChevronDown } from "lucide-react";
import { FAQ } from "@/data/presencia";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { waLink } from "@/lib/whatsapp";

export function Faq() {
  return (
    <section className="bg-cream pb-20" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-bold tracking-widest text-brand uppercase">Preguntas frecuentes</p>
          <h2 id="faq-title" className="mt-2 text-4xl font-extrabold">¿Tienes dudas? 🤔</h2>
          <p className="mt-3 text-muted">Si no encuentras tu respuesta, escríbenos y te ayudamos.</p>
          <a
            href={waLink("¡Hola Pigzas! 🐷 Tengo una pregunta")}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-3 font-extrabold transition hover:bg-ink hover:text-white"
          >
            <WhatsAppIcon className="size-5" /> Preguntar por WhatsApp
          </a>
        </div>
        <div className="grid gap-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white shadow-card open:ring-2 open:ring-pig">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-5 shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="-mt-1 px-5 pb-5 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
