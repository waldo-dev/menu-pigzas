import Image from "next/image";
import { CalendarHeart, MapPinned } from "lucide-react";
import { NOS_HAS_VISTO_EN, TIPOS_EVENTO } from "@/data/presencia";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { waLink } from "@/lib/whatsapp";
import { defaultCopy } from "@/data/storefront-copy";

export function Events({ phone, title, description }: { phone: string; title: string; description: string }) {
  return (
    <section id="eventos" className="scroll-mt-[72px] bg-coal-grain py-20 text-cream" aria-labelledby="eventos-title">
      <div className="store-wrap grid items-center gap-12 lg:grid-cols-2">
        <div data-reveal>
          <p className="eyebrow eyebrow-dark">
            <CalendarHeart className="size-4" /> Pigzas Eventos
          </p>
          <h2 id="eventos-title" className="mt-3 text-[2.6rem] font-extrabold text-white sm:text-6xl">
            {title === defaultCopy.eventTitle ? <>Llevamos las Pigzas <span className="text-cheese">a tu celebración</span></> : title}
          </h2>
          <p className="mt-4 max-w-lg text-lg text-cream/75">
            {description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {TIPOS_EVENTO.map((t) => (
              <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-bold">
                {t}
              </li>
            ))}
          </ul>
          <a
            href={waLink("¡Hola Pigzas! 🐷 Quiero cotizar Pigzas para un evento.\nFecha: \nN° de personas: \nComuna: ", phone)}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-wa px-7 py-4 text-lg font-extrabold text-white shadow-[0_6px_0_var(--color-wa-dark)] transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
          >
            <WhatsAppIcon className="size-6" /> Cotizar mi evento
          </a>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="flex items-center gap-2 font-display text-lg font-extrabold text-white">
              <MapPinned className="size-5 text-cheese" /> Nos has visto en
            </p>
            <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-cream/80 sm:grid-cols-2">
              {NOS_HAS_VISTO_EN.map((e) => (
                <li key={e} className="flex gap-2">
                  <span className="text-cheese">★</span> {e}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal="zoom" style={{ "--d": "150ms" } as React.CSSProperties} className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4 lg:max-w-none">
          <div className="relative col-span-2 aspect-[16/10] -rotate-2 overflow-hidden rounded-3xl border-4 border-white shadow-pop">
            <Image src="/img/pigza-tocina.jpg" alt="Pigza Tocina recién horneada" fill sizes="(min-width:1024px) 520px, 90vw" className="object-cover" />
          </div>
          <div className="relative aspect-square rotate-3 overflow-hidden rounded-3xl border-4 border-white shadow-pop">
            <Image src="/img/instagram/DfVg8_CEzhv.jpg" alt="Pigzas en el Carnaval Cultural Villa O'Higgins" fill sizes="260px" className="object-cover" />
          </div>
          <div className="relative aspect-square -rotate-3 overflow-hidden rounded-3xl border-4 border-white shadow-pop">
            <Image src="/img/instagram/DezcneZTR8S.jpg" alt="Pigzas para compartir" fill sizes="260px" className="object-cover object-top" />
          </div>
        </div>
      </div>
    </section>
  );
}
