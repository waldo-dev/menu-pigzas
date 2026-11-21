import Image from "next/image";
import { site } from "@/config/site";
import { INSTAGRAM_POSTS } from "@/data/presencia";
import { InstagramIcon, TikTokIcon } from "@/components/ui/BrandIcons";

export function Community() {
  const stats = [
    { n: "+5", label: "años de trayectoria" },
    { n: "+200", label: "eventos en los que hemos participado" },
    { n: "+1.000", label: "pigzas vendidas" },
  ];

  return (
    <section id="comunidad" className="scroll-mt-[72px] bg-cream py-20" aria-labelledby="comunidad-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Nuestra trayectoria</p>
            <h2 id="comunidad-title" className="mt-3 max-w-xl text-[2.6rem] font-extrabold sm:text-5xl">
              Más de 5 años compartiendo <span className="text-brand">Pigzas</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted">
              Hemos sido parte de más de 200 eventos y vendido más de 1.000 pigzas.
              Gracias por hacernos parte de sus celebraciones.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-5 py-3 font-extrabold text-white shadow-card transition hover:-translate-y-0.5"
            >
              <InstagramIcon className="size-5" /> Seguir {site.instagram.usuario}
            </a>
            <a
              href={site.tiktok.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-extrabold text-white shadow-card transition hover:-translate-y-0.5"
            >
              <TikTokIcon className="size-5" /> TikTok
            </a>
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-3 divide-x divide-line rounded-[1.75rem] bg-white py-6 shadow-card ring-1 ring-black/[0.04] sm:py-8">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal style={{ "--d": `${i * 110}ms` } as React.CSSProperties} className="px-2 text-center sm:px-6">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="text-brand-gradient block font-display text-[2.1rem] leading-none font-black sm:text-6xl">{s.n}</span>
                <span className="mt-2 block text-xs leading-snug font-bold text-muted sm:text-sm">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {INSTAGRAM_POSTS.map((p, i) => (
            <li key={p.code} data-reveal="zoom" style={{ "--d": `${(i % 4) * 70}ms` } as React.CSSProperties} className={i === 0 ? "col-span-2 row-span-2" : ""}>
              <a
                href={`https://www.instagram.com/p/${p.code}/`}
                target="_blank"
                rel="noopener"
                className="group relative block aspect-square overflow-hidden rounded-3xl bg-pig-soft"
              >
                <Image
                  src={p.imagen}
                  alt={p.alt}
                  fill
                  sizes={i === 0 ? "(min-width:768px) 560px, 100vw" : "(min-width:768px) 280px, 50vw"}
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-transparent p-3 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="flex items-center gap-1.5 text-sm font-bold text-white">
                    <InstagramIcon className="size-4" /> Ver en Instagram
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
