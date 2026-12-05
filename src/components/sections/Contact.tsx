import { Bike, Clock, CreditCard, MapPin } from "lucide-react";
import { directions, openingRows, phoneLabel } from "@/data/storefront";
import type { Operations } from "@/lib/storefront-schema";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { waLink } from "@/lib/whatsapp";

export function Contact({ operations }: { operations: Operations }) {
  const map = directions(operations);
  return (
    <section id="contacto" className="site-anchor bg-cream pb-20" aria-labelledby="contacto-title">
      <div className="store-wrap">
        <div data-reveal className="overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-black/[0.04] lg:grid lg:grid-cols-[1fr_1.1fr]">
          <div className="p-6 sm:p-10">
            <p className="eyebrow">Contacto</p>
            <h2 id="contacto-title" className="mt-3 text-[2.4rem] font-extrabold sm:text-5xl">
              Estamos en <span className="text-brand">{operations.comuna}</span>
            </h2>
            <div className="mt-4">
              <StatusBadge hours={operations.horas} />
            </div>

            <dl className="mt-8 grid gap-6">
              <div className="flex gap-4">
                <dt><MapPin className="size-6 text-brand" /><span className="sr-only">Dirección</span></dt>
                <dd>
                  <a href={map.url} target="_blank" rel="noopener" className="font-bold hover:text-brand">
                    {operations.calle}, {operations.comuna}
                  </a>
                  <p className="text-sm text-muted">Atención solo por WhatsApp</p>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt><Clock className="size-6 text-brand" /><span className="sr-only">Horario</span></dt>
                <dd className="w-full">
                  {openingRows(operations).map((h) => (
                    <p key={h.dias} className="flex justify-between gap-4 border-b border-dashed border-line py-1.5 last:border-0">
                      <span>{h.dias}</span>
                      <b>{h.horas}</b>
                    </p>
                  ))}
                </dd>
              </div>
              <div className="flex gap-4">
                <dt><Bike className="size-6 text-brand" /><span className="sr-only">Despacho</span></dt>
                <dd>
                  <b>Despacho a {operations.comunas.join(", ")}</b>
                  <p className="text-sm text-muted">El costo se confirma por WhatsApp según tu dirección.</p>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt><CreditCard className="size-6 text-brand" /><span className="sr-only">Medios de pago</span></dt>
                <dd className="flex flex-wrap gap-2">
                  {operations.pagos.map((m) => (
                    <span key={m} className="rounded-full bg-cream px-3 py-1 text-sm font-bold">{m}</span>
                  ))}
                </dd>
              </div>
            </dl>

            <a
              href={waLink("¡Hola Pigzas! 🐷 Tengo una consulta", operations.whatsapp)}
              target="_blank"
              rel="noopener"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-wa px-6 py-3.5 font-extrabold text-white transition hover:bg-wa-dark"
            >
              <WhatsAppIcon className="size-5" /> {phoneLabel(operations.whatsapp)}
            </a>
          </div>
          <div className="relative min-h-80 bg-pig-soft">
            <iframe
              title="Mapa de Pigzas Pizzería en Puente Alto"
              src={map.embed}
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
