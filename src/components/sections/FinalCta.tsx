import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FotoViva } from "@/components/motion/FotoViva";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { fotoHero } from "@/data/menu";
import { waLink } from "@/lib/whatsapp";
import { defaultCopy } from "@/data/storefront-copy";

/** Cierre de la página: la foto viva de la portada a todo el ancho, con el llamado a pedir encima. */
export function FinalCta({ phone, title, description }: { phone: string; title: string; description: string }) {
  return (
    <section className="store-wrap bg-cream pb-20" aria-labelledby="cta-title">
      <div
        data-reveal="zoom"
        className="relative isolate overflow-hidden rounded-[2.25rem] bg-coal text-white shadow-pop"
      >
        <div className="absolute inset-0 -z-10">
          <FotoViva id="hero" src={fotoHero ?? "/img/productos/hero.jpg"} alt="" sizes="100vw" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-coal via-coal/85 to-coal/10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-coal/80 via-transparent to-transparent md:hidden" />

        <div className="grid min-h-[26rem] items-center px-6 py-14 sm:px-12 md:min-h-[30rem] md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Image src="/logo.png" alt="" width={180} height={150} className="w-24 drop-shadow-[0_10px_18px_rgb(0_0_0/0.5)] sm:w-28" />
            <h2 id="cta-title" className="mt-5 text-5xl font-black text-balance sm:text-6xl">
              {title === defaultCopy.closingTitle ? <>¿Se te <span className="text-cheese">antojó</span>?</> : title}
            </h2>
            <p className="mt-4 max-w-md text-lg text-pretty text-cream/80">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#menu"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-cheese px-7 py-4 text-lg font-extrabold text-ink shadow-[0_6px_0_#c98f00] transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
              >
                Armar mi pedido <ArrowRight className="size-5 transition group-hover:translate-x-1" />
              </a>
              <a
                href={waLink("¡Hola Pigzas! 🐷 Quiero hacer un pedido", phone)}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/25 bg-white/5 px-7 py-4 text-lg font-extrabold backdrop-blur transition hover:border-wa hover:bg-wa"
              >
                <WhatsAppIcon className="size-6" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
