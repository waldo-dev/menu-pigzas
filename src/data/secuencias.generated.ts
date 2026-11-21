// ⚠️ Archivo generado por scripts/secuencias.mjs — no editar a mano.
// Secuencias de cuadros (videos de Google Flow) para animaciones con scroll.
export interface Variante { base: string; frames: number; w: number; h: number }
export interface Secuencia { desktop: Variante; movil: Variante }
export const SECUENCIAS: Record<string, Secuencia> = {
  "pizza-anatomia": {
    "desktop": {
      "base": "/secuencias/pizza-anatomia/desktop/",
      "frames": 80,
      "w": 1280,
      "h": 720
    },
    "movil": {
      "base": "/secuencias/pizza-anatomia/movil/",
      "frames": 80,
      "w": 720,
      "h": 406
    }
  }
};
/** Fotos vivas: id del producto → video en bucle + portada (su primer cuadro). */
export const VIVOS: Record<string, { video: string; portada: string }> = {
  "2x1-familiar": {
    "video": "/vivos/2x1-familiar.mp4",
    "portada": "/vivos/2x1-familiar.webp"
  },
  "2x1-personal": {
    "video": "/vivos/2x1-personal.mp4",
    "portada": "/vivos/2x1-personal.webp"
  },
  "3x2-familiar": {
    "video": "/vivos/3x2-familiar.mp4",
    "portada": "/vivos/3x2-familiar.webp"
  },
  "arma-tu-pigza": {
    "video": "/vivos/arma-tu-pigza.mp4",
    "portada": "/vivos/arma-tu-pigza.webp"
  },
  "hero": {
    "video": "/vivos/hero.mp4",
    "portada": "/vivos/hero.webp"
  },
  "me-comi-una-salchipapa": {
    "video": "/vivos/me-comi-una-salchipapa.mp4",
    "portada": "/vivos/me-comi-una-salchipapa.webp"
  },
  "momentos-unicos": {
    "video": "/vivos/momentos-unicos.mp4",
    "portada": "/vivos/momentos-unicos.webp"
  },
  "personal-elige-opcion": {
    "video": "/vivos/personal-elige-opcion.mp4",
    "portada": "/vivos/personal-elige-opcion.webp"
  },
  "promo-fin-de-semana": {
    "video": "/vivos/promo-fin-de-semana.mp4",
    "portada": "/vivos/promo-fin-de-semana.webp"
  },
  "promo-personal-aros": {
    "video": "/vivos/promo-personal-aros.mp4",
    "portada": "/vivos/promo-personal-aros.webp"
  },
  "promo-personal-nuggets": {
    "video": "/vivos/promo-personal-nuggets.mp4",
    "portada": "/vivos/promo-personal-nuggets.webp"
  }
};
