import { Bike, Flame, MessageCircleHeart, Sprout } from "lucide-react";

const ITEMS = [
  { Icon: Flame, title: "Horneadas a la piedra", text: "Masa artesanal, crujiente y dorada." },
  { Icon: Sprout, title: "Ingredientes frescos", text: "Y a tu gusto: arma tu Pigza." },
  { Icon: MessageCircleHeart, title: "Atención directa", text: "Hablas con nosotros por WhatsApp." },
  { Icon: Bike, title: "Despacho a domicilio", text: "Puente Alto y La Florida." },
];

export function TrustBar() {
  return (
    <section aria-label="Por qué elegir Pigzas" className="cheese-drip bg-cream pt-14">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:px-6 lg:grid-cols-4 lg:gap-5">
        {ITEMS.map(({ Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-card sm:p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-pig-soft text-red">
              <Icon className="size-6" />
            </span>
            <span>
              <b className="block font-display text-lg leading-tight">{title}</b>
              <span className="text-sm text-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
