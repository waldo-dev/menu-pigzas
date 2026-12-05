import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { waLink } from "@/lib/whatsapp";
import { directions, openingRows, phoneLabel } from "@/data/storefront";
import type { Operations } from "@/lib/storefront-schema";

export function Footer({ operations }: { operations: Operations }) {
  return (
    <footer className="bg-coal pt-16 pb-28 text-cream/80 md:pb-12">
      <div className="store-wrap grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Image src="/logo.png" alt="Pigzas Pizzería" width={150} height={125} className="h-24 w-auto" />
          <p className="mt-4 max-w-xs text-pretty">
            Pizzería artesanal de {operations.comuna}. Pigzas a la piedra con salsa de tomates casera y mucho cariño. 🐷💜
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { href: site.instagram.url, label: "Instagram", Icon: InstagramIcon },
              { href: site.tiktok.url, label: "TikTok", Icon: TikTokIcon },
              { href: site.facebook.url, label: "Facebook", Icon: FacebookIcon },
              { href: waLink("¡Hola Pigzas! 🐷", operations.whatsapp), label: "WhatsApp", Icon: WhatsAppIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
          <a href={site.uberEats.url} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-bold text-white hover:bg-white/20">
            También en <span className="rounded bg-[#06c167] px-1.5 text-xs font-black text-black">Uber Eats</span>
          </a>
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-white">Visítanos</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={directions(operations).url} target="_blank" rel="noopener" className="flex gap-2 hover:text-white">
                <MapPin className="mt-0.5 size-5 shrink-0 text-cheese" />
                {operations.calle}, {operations.comuna}
              </a>
            </li>
            <li>
              <a href={waLink("¡Hola Pigzas! 🐷", operations.whatsapp)} target="_blank" rel="noopener" className="flex gap-2 hover:text-white">
                <Phone className="mt-0.5 size-5 shrink-0 text-cheese" />
                {phoneLabel(operations.whatsapp)}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-white">Horario</h3>
          <ul className="mt-4 space-y-2">
            {openingRows(operations).map((h) => (
              <li key={h.dias} className="flex justify-between gap-4 border-b border-white/10 pb-2">
                <span>{h.dias}</span>
                <b className="text-white">{h.horas}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="store-wrap mt-12 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-6 text-sm text-cream/50">
        <p>© Pigzas Pizzería · Puente Alto, Chile</p>
        <p>Hecho con 🧀 para los amantes de la pizza</p>
      </div>
    </footer>
  );
}
