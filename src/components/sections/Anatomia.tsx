import { SECUENCIAS } from "@/data/secuencias.generated";
import { INGREDIENTES } from "@/data/menu";
import { ScrollSequence, type Escena } from "@/components/motion/ScrollSequence";

/** Id del video en media/videos (ver docs/prompts-videos.md, clip 1). */
export const ID_ANATOMIA = "pizza-anatomia";

// El clip muestra la pizza desarmándose en capas; en modo "ida-vuelta" la primera mitad del scroll
// la desarma y la segunda la vuelve a armar. Los pasos calzan con lo que se ve en cada momento.
const ESCENAS: Escena[] = [
  { desde: 0, hasta: 0.13, tipo: "intro", kicker: "Anatomía de una Pigza", titulo: "Mírala por dentro", texto: "Sigue bajando ↓" },
  {
    desde: 0.17,
    hasta: 0.31,
    tipo: "paso",
    titulo: "Tus 2 ingredientes",
    texto: `Elige entre ${INGREDIENTES.length}: pepperoni, choricillo, jamón, choclo, aceitunas, jalapeño y más.`,
  },
  { desde: 0.34, hasta: 0.48, tipo: "paso", titulo: "Harta mozzarella", texto: "De la que se estira cuando sacas el trozo." },
  { desde: 0.52, hasta: 0.66, tipo: "paso", titulo: "Salsa casera", texto: "Tomates con receta de la casa, en cada Pigza." },
  { desde: 0.69, hasta: 0.82, tipo: "paso", titulo: "A la piedra", texto: "Masa horneada a la piedra, de bordes dorados y crujientes." },
  {
    desde: 0.87,
    hasta: 1.1,
    tipo: "final",
    titulo: "Y así llega a tu mesa",
    extra: (
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href="#menu"
          className="inline-flex items-center justify-center rounded-full bg-cheese px-8 py-4 text-lg font-extrabold text-ink [text-shadow:none] shadow-[0_6px_0_#c98f00] transition hover:-translate-y-0.5"
        >
          Ver el menú
        </a>
        <a
          href="#cat-arma"
          className="inline-flex items-center justify-center rounded-full border-2 border-white/40 px-8 py-4 text-lg font-bold text-white backdrop-blur transition hover:border-brand hover:bg-brand"
        >
          Arma la tuya
        </a>
      </div>
    ),
  },
];

/** Sección con el video de la pizza desarmándose/armándose. No aparece hasta que exista el clip. */
export function Anatomia() {
  const secuencia = SECUENCIAS[ID_ANATOMIA];
  if (!secuencia) return null;
  return (
    <ScrollSequence
      secuencia={secuencia}
      escenas={ESCENAS}
      modo="ida-vuelta"
      pantallas={3}
      alt="Pigza de pepperoni que se separa en capas (ingredientes, mozzarella, salsa y masa) y se vuelve a armar"
    />
  );
}
