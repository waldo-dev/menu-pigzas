const ITEMS = ["🍕 Pigzaliciosas", "🔥 2x1 Familiar $16.990", "🐷 3x2 Familiar $23.990", "🤤 Arma tu Pigza", "🍕 2x1 Personal $9.000", "🛵 Puente Alto · La Florida", "💜 ¡Nos gusta acompañarte!"];

export function Ticker() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y-[3px] border-ink bg-cheese text-ink" aria-hidden>
      <div className="flex w-max animate-ticker">
        {row.map((t, i) => (
          <span key={i} className="px-7 py-3 font-display text-xl font-extrabold whitespace-nowrap">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
