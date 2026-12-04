import Image from "next/image";
import type { CSSProperties } from "react";

const ingredients: Record<string, { asset: string; width: number; count: number }> = {
  Choclo: { asset: "choclo", width: 5.5, count: 17 },
  "Cebolla caramel": { asset: "cebolla", width: 12, count: 11 },
  "Cebolla morada": { asset: "cebolla-morada", width: 11, count: 11 },
  Pimentón: { asset: "pimenton", width: 11, count: 11 },
  Tomate: { asset: "tomate", width: 13, count: 8 },
  Aceitunas: { asset: "aceituna", width: 6.5, count: 15 },
  "Ají jalapeño": { asset: "jalapeno", width: 7, count: 13 },
  "Jamón vegano": { asset: "jamon-vegano", width: 11, count: 10 },
  Choricillo: { asset: "choricillo", width: 10, count: 11 },
  Jamón: { asset: "jamon", width: 11, count: 10 },
  Salame: { asset: "salame", width: 12, count: 9 },
  Pepperoni: { asset: "pepperoni", width: 11, count: 11 },
};
const assets = "/img/pizza-builder";
const ingredientNames = Object.keys(ingredients);

/** Independent layers keep every pizza's preview tied to its actual selection. */
export function PizzaPreview({ selected, animating, label }: { selected: string[]; animating: string[]; label: string }) {
  return (
    <div className="pizza-builder-preview" data-pizza-preview role="img" aria-label={`${label}: salsa de tomates, mozzarella${selected.length ? `, ${selected.join(", ")}` : ", sin ingredientes seleccionados"}`}>
      <Image src={`${assets}/base.webp`} alt="" fill sizes="(min-width: 768px) min(400px, 40vw, 45vh), 160px" className="pizza-builder-base" loading="eager" />
      {selected.map((name) => {
        const ingredient = ingredients[name];
        if (!ingredient) return null;
        const layer = ingredientNames.indexOf(name);

        return (
          <div key={name} className="pointer-events-none absolute inset-0" aria-hidden="true" data-ingredient={name} data-dropping={animating.includes(name) || undefined}>
            {Array.from({ length: ingredient.count }, (_, i) => {
              // Vary the scatter by ingredient so adding or removing one never moves the others.
              const angle = i * 2.39996 + layer * 2.2 + Math.sin(i * 5 + layer) * 0.24;
              const radius = 35 * Math.sqrt((i + 0.55) / ingredient.count);
              const drift = Math.cos(i * 7 + layer) * 82;
              const style = {
                left: `${50 + Math.cos(angle) * radius}%`,
                top: `${50 + Math.sin(angle) * radius}%`,
                width: `${ingredient.width * (0.83 + ((i * 7) % 9) / 28)}%`,
                "--rest-angle": `${i * 63 - layer * 42}deg`,
                "--drop-x": `${drift.toFixed(1)}%`,
                "--drop-y": `${-220 - (i % 5) * 40}%`,
                "--spin": `${Math.round(drift * 0.65)}deg`,
                "--drop-time": `${480 + (i % 5) * 28}ms`,
                "--drop-delay": `${i * 15 + (i % 3) * 10}ms`,
              } as CSSProperties;
              return (
                <span key={i} className="pizza-builder-topping" style={style}>
                  <Image src={`${assets}/${ingredient.asset}.webp`} alt="" fill sizes="80px" unoptimized loading="eager" />
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
