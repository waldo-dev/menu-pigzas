import Image from "next/image";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { waLink } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section className="bg-cream pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-cheese px-6 py-12 text-center sm:px-12">
          <Image src="/ilustraciones/deco-pepperoni.svg" alt="" width={80} height={80} aria-hidden className="absolute top-6 left-6 w-14 animate-drift" />
          <Image src="/ilustraciones/deco-champinon.svg" alt="" width={80} height={80} aria-hidden className="absolute right-8 bottom-6 w-14 animate-drift [animation-delay:-3s]" />
          <Image src="/logo.png" alt="" width={180} height={150} className="mx-auto w-32 animate-float" />
          <h2 className="mt-4 text-4xl font-black text-balance sm:text-5xl">¿Se te antojó? 🤤</h2>
          <p className="mx-auto mt-3 max-w-md text-lg font-semibold text-ink/75">Arma tu pedido en un minuto o escríbenos directo. ¡Te esperamos!</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#menu" className="rounded-full bg-ink px-7 py-4 text-lg font-extrabold text-white transition hover:-translate-y-0.5">
              Armar mi pedido
            </a>
            <a
              href={waLink("¡Hola Pigzas! 🐷 Quiero hacer un pedido")}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-wa px-7 py-4 text-lg font-extrabold text-white transition hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-6" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
