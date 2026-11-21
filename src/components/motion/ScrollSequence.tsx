"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import type { Secuencia, Variante } from "@/data/secuencias.generated";

export interface Escena {
  /** Tramo del scroll (0 a 1) en que se muestra el texto. */
  desde: number;
  hasta: number;
  /** "intro" arriba al centro, "paso" al costado (numerado), "final" abajo al centro. */
  tipo: "intro" | "paso" | "final";
  kicker?: string;
  titulo: string;
  texto?: string;
  /** Botones u otro contenido bajo el texto. */
  extra?: ReactNode;
}

interface Props {
  secuencia: Secuencia;
  escenas: Escena[];
  /** Largo del recorrido en alturas de pantalla (más = animación más lenta). */
  pantallas?: number;
  /**
   * "ida-vuelta": el video avanza hasta la mitad del scroll y luego retrocede.
   * Con un clip de "la pizza se desarma" se obtiene desarmar → armar.
   */
  modo?: "normal" | "ida-vuelta";
  alt: string;
}

const MQ_REDUCIDO = "(prefers-reduced-motion: reduce)";
const movimientoReducido = () => window.matchMedia(MQ_REDUCIDO).matches;
const suscribirMovimiento = (cb: () => void) => {
  const mq = window.matchMedia(MQ_REDUCIDO);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const url = (v: Variante, i: number) => `${v.base}${String(i + 1).padStart(4, "0")}.webp`;
/** En celular se muestra esta fracción central del ancho del video. */
const ENCUADRE_MOVIL = 0.62;
/** En celular, centro vertical del video (fracción de la pantalla). */
const CENTRO_MOVIL = 0.36;
const FONDO = "#1b110d"; // --color-coal
const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** Suavizado del scroll: fracción que avanza por cuadro hacia la posición real. */
const SUAVIDAD = 0.14;
/** Duración del fundido de los textos (fracción del recorrido). */
const FUNDIDO = 0.035;

/** Orden de carga: cuadros espaciados primero (la animación funciona enseguida), después el resto. */
function ordenDeCarga(n: number) {
  const orden: number[] = [];
  const visto = new Set<number>();
  for (const paso of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < n; i += paso) {
      if (visto.has(i)) continue;
      visto.add(i);
      orden.push(i);
    }
  }
  if (!visto.has(n - 1)) orden.push(n - 1);
  return orden;
}

/** Texto de una escena. Las partes con data-revela entran desde abajo, como detrás de una máscara. */
function Texto({ e, numero, total }: { e: Escena; numero?: number; total: number }) {
  const centrado = e.tipo !== "paso";
  return (
    <div className={centrado ? "text-center" : ""}>
      {(numero || e.kicker) && (
        <p className={`flex items-center gap-3 text-xs font-extrabold tracking-[0.25em] text-cheese uppercase sm:text-sm ${centrado ? "justify-center" : ""}`}>
          {numero && (
            <span className="tabular-nums">
              {String(numero).padStart(2, "0")}
              <span className="text-cream/40"> / {String(total).padStart(2, "0")}</span>
            </span>
          )}
          {numero && <span aria-hidden className="h-px w-8 bg-cheese/60" />}
          {e.kicker}
        </p>
      )}
      <h2 className="mt-3 overflow-hidden pb-1 font-display text-[2.6rem] leading-[0.95] font-extrabold text-balance text-white sm:text-6xl lg:text-7xl">
        <span data-revela className="block will-change-transform">
          {e.titulo}
        </span>
      </h2>
      {e.texto && (
        <p data-revela-suave className={`mt-4 max-w-sm text-base text-pretty text-cream/80 sm:text-lg ${centrado ? "mx-auto" : ""}`}>
          {e.texto}
        </p>
      )}
      {e.extra && <div data-revela-suave className="mt-7">{e.extra}</div>}
    </div>
  );
}

/**
 * Video fotorrealista (generado en Google Flow) que avanza con el scroll, cuadro a cuadro,
 * dibujado en un <canvas>. La sección queda fija mientras dura el recorrido.
 */
export function ScrollSequence({ secuencia, escenas, pantallas = 3, modo = "normal", alt }: Props) {
  const seccion = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const textos = useRef<(HTMLDivElement | null)[]>([]);
  const indicador = useRef<HTMLOListElement>(null);
  const reducido = useSyncExternalStore(suscribirMovimiento, movimientoReducido, () => false);

  const pasos = escenas.filter((e) => e.tipo === "paso");

  useEffect(() => {
    if (reducido) return;
    const el = seccion.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;

    const v = window.matchMedia("(max-width: 767px)").matches ? secuencia.movil : secuencia.desktop;
    const imgs: (HTMLImageElement | null)[] = Array(v.frames).fill(null);
    let cargando = false;
    let dibujado = -1;
    let raf = 0;
    let vivo = true;
    let actual = -1; // progreso suavizado

    const cargar = () => {
      if (cargando) return;
      cargando = true;
      const cola = ordenDeCarga(v.frames);
      // 4 descargas en paralelo
      const siguiente = () => {
        const i = cola.shift();
        if (i === undefined || !vivo) return;
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          imgs[i] = img;
          dibujado = -1; // puede haber un cuadro más cercano al actual
          pedir();
          siguiente();
        };
        img.onerror = siguiente;
        img.src = url(v, i);
      };
      for (let k = 0; k < 4; k++) siguiente();
    };

    const cuadroMasCercano = (i: number) => {
      for (let d = 0; d < v.frames; d++) {
        if (imgs[i - d]) return i - d;
        if (imgs[i + d]) return i + d;
      }
      return -1;
    };

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      dibujado = -1;
    };

    const progreso = () => {
      const r = el.getBoundingClientRect();
      return clamp(-r.top / (r.height - window.innerHeight));
    };

    const dibujar = (img: HTMLImageElement) => {
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!(cv.height > cv.width && iw > ih)) {
        // object-fit: cover, recortando sobre todo abajo (arriba está el menú y lo que vuela)
        const s = Math.max(cv.width / iw, cv.height / ih);
        const w = iw * s;
        const h = ih * s;
        ctx.drawImage(img, (cv.width - w) / 2, (cv.height - h) * 0.1, w, h);
        return;
      }
      // Video horizontal en pantalla vertical: se muestra el centro (donde está la comida),
      // arriba, y los bordes se funden con el fondo; el texto va debajo.
      const s = Math.max(cv.width / (iw * ENCUADRE_MOVIL), (cv.height * 0.46) / ih);
      const w = iw * s;
      const h = ih * s;
      const y = cv.height * CENTRO_MOVIL - h / 2;
      ctx.fillStyle = FONDO;
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.drawImage(img, (cv.width - w) / 2, y, w, h);
      const borde = h * 0.2;
      for (const [y0, y1] of [[y + borde, y], [y + h - borde, y + h]]) {
        const g = ctx.createLinearGradient(0, y0, 0, y1);
        g.addColorStop(0, "rgb(27 17 13 / 0)");
        g.addColorStop(1, FONDO);
        ctx.fillStyle = g;
        ctx.fillRect(0, Math.min(y0, y1) - 1, cv.width, borde + 2);
      }
    };

    const frame = () => {
      raf = 0;
      const objetivo = progreso();
      actual = actual < 0 ? objetivo : actual + (objetivo - actual) * SUAVIDAD;
      if (Math.abs(objetivo - actual) < 0.0004) actual = objetivo;
      const p = actual;

      const t = modo === "ida-vuelta" ? 1 - Math.abs(1 - 2 * p) : p;
      const i = cuadroMasCercano(Math.round(t * (v.frames - 1)));
      if (i >= 0 && i !== dibujado) {
        dibujar(imgs[i]!);
        dibujado = i;
      }

      // textos: fundido + el título sube detrás de una máscara
      let pasoActivo = -1;
      let nPaso = 0;
      escenas.forEach((e, k) => {
        const esPaso = e.tipo === "paso";
        if (esPaso) nPaso++;
        const nodo = textos.current[k];
        if (!nodo) return;
        const o = clamp(Math.min((p - e.desde) / FUNDIDO, (e.hasta - p) / FUNDIDO));
        if (esPaso && p >= e.desde && p <= e.hasta) pasoActivo = nPaso - 1;
        nodo.style.opacity = String(o);
        nodo.style.visibility = o > 0 ? "visible" : "hidden";
        const sale = p > (e.desde + e.hasta) / 2; // al salir, sube; al entrar, viene de abajo
        nodo.querySelectorAll<HTMLElement>("[data-revela]").forEach((n) => {
          n.style.transform = `translateY(${(1 - o) * (sale ? -60 : 105)}%)`;
        });
        nodo.querySelectorAll<HTMLElement>("[data-revela-suave]").forEach((n) => {
          n.style.transform = `translateY(${(1 - o) * (sale ? -12 : 20)}px)`;
        });
      });
      indicador.current?.querySelectorAll("li").forEach((li, k) => {
        li.dataset.activo = String(k === pasoActivo);
        li.dataset.hecho = String(pasoActivo >= 0 && k < pasoActivo);
      });
      if (indicador.current) indicador.current.style.opacity = pasoActivo >= 0 ? "1" : "0";

      if (actual !== objetivo) pedir();
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    // empieza a descargar un poco antes de llegar a la sección
    const io = new IntersectionObserver(([en]) => en.isIntersecting && cargar(), { rootMargin: "150% 0px" });
    io.observe(el);
    const ro = new ResizeObserver(() => (ajustar(), pedir()));
    ro.observe(cv);
    window.addEventListener("scroll", pedir, { passive: true });
    ajustar();
    pedir();

    return () => {
      vivo = false;
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", pedir);
      cancelAnimationFrame(raf);
    };
  }, [secuencia, escenas, modo, reducido]);

  // Movimiento reducido: imagen fija y los textos en lista, sin scroll largo.
  if (reducido) {
    const v = secuencia.desktop;
    let n = 0;
    return (
      <section className="bg-coal text-cream">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url(v, modo === "ida-vuelta" ? v.frames - 1 : 0)} alt={alt} className="aspect-video w-full object-cover" />
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6">
          {escenas.map((e, k) => (
            <Texto key={k} e={{ ...e, tipo: "paso" }} numero={e.tipo === "paso" ? ++n : undefined} total={pasos.length} />
          ))}
        </div>
      </section>
    );
  }

  let n = 0;
  return (
    <section ref={seccion} style={{ height: `${pantallas * 100}svh` }} className="relative bg-coal">
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas ref={canvas} role="img" aria-label={alt} className="absolute inset-0 size-full" />

        {/* sombras para leer el texto: lateral en escritorio, arriba y abajo siempre */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-coal/95 via-coal/70 to-transparent md:block" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-coal/80 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-coal/90 to-transparent" />

        {/* indicador de capas */}
        <ol
          ref={indicador}
          aria-hidden
          style={{ opacity: 0 }}
          className="absolute top-1/2 right-6 hidden -translate-y-1/2 flex-col gap-4 transition-opacity duration-500 lg:flex"
        >
          {pasos.map((e, k) => (
            <li key={k} data-activo="false" className="group flex items-center justify-end gap-3 text-sm font-bold text-cream/45 transition-colors data-[activo=true]:text-white">
              <span className="translate-x-2 opacity-0 transition-all duration-300 group-data-[activo=true]:translate-x-0 group-data-[activo=true]:opacity-100">
                {e.titulo}
              </span>
              <span className="size-2.5 rounded-full border-2 border-cream/50 transition-all duration-300 group-data-[activo=true]:scale-125 group-data-[activo=true]:border-cheese group-data-[activo=true]:bg-cheese group-data-[hecho=true]:border-cheese/70" />
            </li>
          ))}
        </ol>

        {escenas.map((e, k) => {
          const numero = e.tipo === "paso" ? ++n : undefined;
          const pos =
            e.tipo === "intro"
              ? "inset-x-5 top-[13svh] md:top-[16svh]"
              : e.tipo === "final"
                ? "inset-x-5 bottom-[12svh] md:bottom-[10svh]"
                : "inset-x-6 top-[64svh] md:inset-x-auto md:top-1/2 md:left-[7vw] md:max-w-xl md:-translate-y-1/2";
          return (
            <div
              key={k}
              ref={(nodo) => {
                textos.current[k] = nodo;
              }}
              style={{ opacity: 0, visibility: "hidden" }}
              className={`absolute ${pos} text-cream [text-shadow:0_2px_24px_rgb(0_0_0/0.55)]`}
            >
              <Texto e={e} numero={numero} total={pasos.length} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
