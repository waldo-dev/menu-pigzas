import { Bike, Flame, MessageCircleHeart, Sprout } from "lucide-react";

const ITEMS = [
  { Icon: Flame, title: "Horneadas a la piedra", text: "Masa artesanal, crujiente y dorada." },
  { Icon: Sprout, title: "Salsa casera", text: "Receta de la casa + harta mozzarella." },
  { Icon: MessageCircleHeart, title: "Atención directa", text: "Hablas con nosotros por WhatsApp." },
  { Icon: Bike, title: "Despacho a domicilio", text: "Puente Alto y La Florida." },
];

/** Franja oscura que continúa las promos: los 4 motivos para pedir, sin cajas. */
export function TrustBar() {
  return (
    <section aria-label="Por qué elegir Pigzas" className="relative bg-coal text-cream">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-7 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:gap-0 lg:py-12">
        {ITEMS.map(({ Icon, title, text }, i) => (
          <li
            key={title}
            data-reveal
            style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
            className="flex flex-col gap-3 sm:flex-row sm:items-start lg:border-l lg:border-white/10 lg:px-6 lg:first:border-l-0 lg:first:pl-0"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cheese/10 text-cheese ring-1 ring-cheese/25">
              <Icon className="size-6" />
            </span>
            <span>
              <b className="block font-display text-lg leading-tight text-white">{title}</b>
              <span className="mt-0.5 block text-sm text-cream/60">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
