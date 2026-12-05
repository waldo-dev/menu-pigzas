import { CheckCheck } from "lucide-react";
import { FotoViva } from "@/components/motion/FotoViva";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { FOTOS } from "@/data/fotos.generated";
import { defaultCopy } from "@/data/storefront-copy";

const STEPS = [
  { n: "01", title: "Elige tus Pigzas", text: "Una promo, una favorita o arma la tuya con 2 ingredientes.", foto: "2x1-familiar" },
  { n: "02", title: "Arma tu pedido", text: "Súmale nuggets, salchipapas, empanadas o bebida. Elige despacho o retiro.", foto: "promo-personal-nuggets" },
  { n: "03", title: "Envíalo por WhatsApp", text: "Nos llega con todo el detalle y te confirmamos por el mismo chat.", foto: null },
] as const;

/** Simulación del chat de WhatsApp para el paso 3 (más claro que un ícono suelto). */
function ChatMock() {
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col justify-end gap-2 bg-[#0b141a] bg-[radial-gradient(circle_at_20%_10%,rgb(37_211_102/0.18),transparent_55%)] p-4">
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#005c4b] px-3 py-2 text-[13px] leading-snug text-white shadow">
        ¡Hola Pigzas! 🐷 Quiero pedir:
        <br />• 2x1 Familiar (pepperoni / choclo)
        <br />• Nuggets x6
        <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/60">
          21:04 <CheckCheck className="size-3.5 text-sky-400" />
        </span>
      </div>
      <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-[#202c33] px-3 py-2 text-[13px] leading-snug text-white shadow">
        ¡Recibido! Te confirmamos al tiro 🍕💜
        <span className="mt-1 block text-right text-[10px] text-white/50">21:05</span>
      </div>
    </div>
  );
}

export function HowToOrder({ title, description }: { title: string; description: string }) {
  return (
    <section className="bg-cream pt-8 pb-24" aria-labelledby="como-title">
      <div className="store-wrap">
        <div data-reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Así de simple</p>
            <h2 id="como-title" className="mt-3 text-[2.6rem] font-extrabold sm:text-5xl">
              {title === defaultCopy.orderTitle ? <>Pedir es <span className="text-brand">facilito</span></> : title}
            </h2>
          </div>
          <p className="max-w-sm text-muted md:text-right">{description}</p>
        </div>

        <ol className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              data-reveal
              style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
              className="group overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-black/[0.04]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-coal">
                {s.foto ? (
                  <FotoViva
                    id={s.foto}
                    src={FOTOS[s.foto] ?? "/logo.png"}
                    alt=""
                    sizes="(min-width: 768px) 360px, 100vw"
                    className="transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <ChatMock />
                )}
              </div>
              <div className="flex items-start gap-4 p-5 sm:p-6">
                <span
                  aria-hidden
                  className="font-display text-5xl leading-[0.8] font-black text-transparent [-webkit-text-stroke:2px_var(--color-brand)]"
                >
                  {s.n}
                </span>
                <div>
                  <h3 className="flex items-center gap-2 text-2xl font-extrabold">
                    {s.title}
                    {!s.foto && <WhatsAppIcon className="size-5 text-wa" />}
                  </h3>
                  <p className="mt-1.5 text-muted">{s.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
