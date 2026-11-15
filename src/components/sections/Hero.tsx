import Image from "next/image";
import { ArrowDown, Bike, Camera } from "lucide-react";
import { site } from "@/config/site";
import { INSTAGRAM_POSTS } from "@/data/presencia";
import { fotoHero } from "@/data/menu";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Burst } from "@/components/ui/Burst";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { waLink } from "@/lib/whatsapp";

const FLOATERS = [
  { src: "/ilustraciones/deco-pepperoni.svg", cls: "top-[14%] left-[46%] w-12 hidden lg:block" },
  { src: "/ilustraciones/deco-albahaca.svg", cls: "top-[8%] right-[6%] w-10 [animation-delay:-3s]" },
  { src: "/ilustraciones/deco-champinon.svg", cls: "bottom-[14%] left-[3%] w-12 [animation-delay:-2s]" },
  { src: "/ilustraciones/deco-tomate.svg", cls: "top-[30%] left-[1.5%] w-9 [animation-delay:-5s]" },
  { src: "/ilustraciones/deco-aceituna.svg", cls: "bottom-[10%] left-[48%] w-7 [animation-delay:-1s] hidden md:block" },
  { src: "/ilustraciones/deco-pimenton.svg", cls: "bottom-[18%] right-[3%] w-8 [animation-delay:-4s] hidden md:block" },
];

export function Hero() {
  const avatars = INSTAGRAM_POSTS.slice(0, 4);
  return (
    <section id="inicio" className="bg-coal-grain relative isolate overflow-hidden text-cream">
      {/* ingredientes flotando */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {FLOATERS.map((f) => (
          <Image key={f.src} src={f.src} alt="" width={60} height={60} className={`absolute animate-drift opacity-90 drop-shadow-lg ${f.cls}`} />
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-20 sm:px-6 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-bold backdrop-blur">
            🐷 Pizzería artesanal · {site.direccion.comuna}
          </span>
          <h1 className="mt-5 text-[2.9rem] font-extrabold text-balance text-white sm:text-6xl lg:text-7xl">
            Pizzas a la piedra que son{" "}
            <span className="relative inline-block text-cheese">
              Pigzaliciosas
              <svg aria-hidden viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full text-brand" preserveAspectRatio="none">
                <path d="M2 14 Q 75 2 150 10 T 298 6" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-pretty text-cream/75 lg:mx-0">
            Salsa de tomates casera, harta mozzarella y promos 2x1 toda la semana. Arma tu pedido en un minuto y nos llega directo a
            WhatsApp. 🍕
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#menu"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-cheese px-7 py-4 text-lg font-extrabold text-ink shadow-[0_6px_0_#c98f00] transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none"
            >
              Ver el menú <ArrowDown className="size-5 transition group-hover:translate-y-0.5" />
            </a>
            <a
              href={waLink("¡Hola Pigzas! 🐷 Quiero hacer un pedido")}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/25 px-7 py-4 text-lg font-bold text-white transition hover:border-wa hover:bg-wa"
            >
              <WhatsAppIcon className="size-6" /> Pedir por WhatsApp
            </a>
          </div>

          {/* confianza */}
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <StatusBadge className="bg-white/10! text-white!" />
            <span className="inline-flex items-center gap-2 text-sm font-bold text-cream/80">
              <Bike className="size-5 text-cheese" /> Despacho a {site.comunasDespacho.join(" y ")}
            </span>
          </div>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white/5 py-2 pr-4 pl-2 transition hover:bg-white/10"
          >
            <span className="flex -space-x-3">
              {avatars.map((a) => (
                <Image key={a.code} src={a.imagen} alt="" width={40} height={40} className="size-10 rounded-full border-2 border-coal object-cover" />
              ))}
            </span>
            <span className="text-left text-sm leading-tight">
              <b className="block text-white">+{site.instagram.seguidores.toLocaleString("es-CL")} seguidores</b>
              <span className="text-cream/70">nos siguen en Instagram {site.instagram.usuario}</span>
            </span>
          </a>
        </div>

        {/* foto real */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/3.4] rotate-2 overflow-hidden rounded-[2rem] border-[6px] border-white shadow-pop">
            <Image
              src={fotoHero ?? "/img/instagram/DefYchLTlXF.jpg"}
              alt="Pigza de pepperoni y pimentón horneada a la piedra por Pigzas"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover"
            />
            {!fotoHero && (
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                <Camera className="size-3.5" /> Foto real de nuestra cocina
              </span>
            )}
          </div>
          <Image
            src="/logo.png"
            alt=""
            width={260}
            height={216}
            className="absolute -bottom-10 -left-6 w-40 animate-float drop-shadow-[0_12px_20px_rgb(0_0_0/0.45)] sm:w-52"
          />
          <a href="#promos" aria-label="Ver promo 2x1 Familiar desde $16.990" className="absolute -top-8 -right-4 rotate-12 transition hover:scale-105 hover:rotate-6">
            <Burst className="w-32 drop-shadow-[0_8px_16px_rgb(0_0_0/0.5)] sm:w-40">
              <span className="block text-4xl font-black sm:text-5xl">2x1</span>
              <span className="block text-[11px] font-bold sm:text-xs">Familiar desde</span>
              <span className="block text-lg font-black sm:text-xl">$16.990</span>
            </Burst>
          </a>
        </div>
      </div>
    </section>
  );
}
