const ITEMS = ["🍕 Pigzaliciosas", "🔥 Horneadas a la piedra", "🐷 2x1 imperdible", "🤤 Arma tu Pigza", "🛵 Puente Alto · La Florida", "💜 Pigzas para todos"];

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
