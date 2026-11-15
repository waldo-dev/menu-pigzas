import clsx from "clsx";

/** Estrella de puntas (como el sello de precio de los afiches de Pigzas). */
const PUNTAS = 24;
const POLY = Array.from({ length: PUNTAS * 2 }, (_, i) => {
  const r = i % 2 === 0 ? 50 : 42;
  const a = (Math.PI * i) / PUNTAS - Math.PI / 2;
  return `${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`;
}).join(", ");

export function Burst({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={clsx("grid aspect-square place-items-center bg-brand text-center font-display leading-none text-white", className)}
      style={{ clipPath: `polygon(${POLY})` }}
    >
      <span className="px-[14%]">{children}</span>
    </span>
  );
}
