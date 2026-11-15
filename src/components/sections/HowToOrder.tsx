import Image from "next/image";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const STEPS = [
  { n: 1, title: "Elige tus Pigzas", text: "Una promo, una favorita o arma la tuya con 2 ingredientes.", img: "/ilustraciones/arma-tu-pigza.svg" },
  { n: 2, title: "Arma tu pedido", text: "Súmale nuggets, salchipapas, empanadas o bebida. Elige despacho o retiro.", img: "/ilustraciones/promo-pigza-alitas.svg" },
  { n: 3, title: "Envíalo por WhatsApp", text: "Nos llega con todo el detalle y te confirmamos por el mismo chat.", img: null },
];

export function HowToOrder() {
  return (
    <section className="bg-cream pt-20" aria-labelledby="como-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[2rem] bg-white p-6 shadow-card sm:p-10">
          <div className="text-center">
            <p className="font-bold tracking-widest text-brand uppercase">Así de simple</p>
            <h2 id="como-title" className="mt-2 text-4xl font-extrabold">Pedir es facilito 🐷</h2>
          </div>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {STEPS.map((s, i) => (
              <li key={s.n} className="relative text-center">
                {i < STEPS.length - 1 && (
                  <span aria-hidden className="absolute top-16 left-[62%] hidden w-[76%] border-t-[3px] border-dashed border-pig md:block" />
                )}
                <div className="relative mx-auto grid size-32 place-items-center overflow-hidden rounded-full bg-pig-soft ring-8 ring-cream">
                  {s.img ? (
                    <Image src={s.img} alt="" width={200} height={150} className="h-full w-auto max-w-none object-cover" />
                  ) : (
                    <span className="grid size-full place-items-center bg-gradient-to-br from-wa to-wa-dark text-white">
                      <WhatsAppIcon className="size-14" />
                    </span>
                  )}
                  <span className="absolute top-1 left-1 grid size-9 place-items-center rounded-full bg-brand font-display text-lg font-black text-white shadow">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-extrabold">{s.title}</h3>
                <p className="mx-auto mt-1.5 max-w-xs text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
