// Convierte los videos de Google Flow (Veo) en secuencias de cuadros para animar con el scroll.
//
//   media/videos/<id>.mp4          → video original (16:9, el de escritorio)
//   media/videos/<id>.movil.mp4    → versión vertical 9:16 para celular (opcional)
//
// Genera public/secuencias/<id>/{desktop,movil}/0001.webp… y src/data/secuencias.generated.ts.
// Solo vuelve a extraer si el video es más nuevo que los cuadros. Los cuadros SÍ se suben al repo
// (los videos originales no: pesan mucho), así el build en producción funciona sin ffmpeg.
//
// "Fotos vivas" (videos cortos en bucle para promos y fichas de producto):
//   media/videos/vivos/<id-producto>.mp4  → public/vivos/<id-producto>.mp4 (comprimido, sin audio)
//
// Uso: npm run secuencias           (también corre solo antes de dev y build)
//      npm run secuencias -- --force (re-extrae todo)
import { readdirSync, writeFileSync, existsSync, mkdirSync, rmSync, statSync } from "node:fs";
import { join, parse } from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();
const VIDEOS = join(ROOT, "media", "videos");
const OUT_DIR = join(ROOT, "public", "secuencias");
const OUT_TS = join(ROOT, "src", "data", "secuencias.generated.ts");
const FORCE = process.argv.includes("--force");

/** Cuadros por secuencia: suficientes para que se vea fluido sin hacer pesada la página. */
const MAX_FRAMES = 80;
const VARIANTES = {
  desktop: { ancho: 1280, calidad: 62 },
  movil: { ancho: 720, calidad: 60 },
};

/** Binario de ffmpeg-static (devDependency). null si no está instalado. */
function ffmpegPath() {
  const bin = join(ROOT, "node_modules", "ffmpeg-static", process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg");
  return existsSync(bin) ? bin : null;
}

function duracion(ffmpeg, video) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-i", video], { encoding: "utf8" });
  const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(r.stderr ?? "");
  return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 8;
}

function extraer(ffmpeg, video, destino, { ancho, calidad }) {
  rmSync(destino, { recursive: true, force: true });
  mkdirSync(destino, { recursive: true });
  const fps = Math.min(30, MAX_FRAMES / duracion(ffmpeg, video));
  const r = spawnSync(
    ffmpeg,
    [
      "-hide_banner", "-loglevel", "error", "-i", video,
      "-vf", `fps=${fps.toFixed(4)},scale=${ancho}:-2:flags=lanczos`,
      "-frames:v", String(MAX_FRAMES),
      "-c:v", "libwebp", "-quality", String(calidad), "-compression_level", "5",
      join(destino, "%04d.webp"),
    ],
    { encoding: "utf8" },
  );
  if (r.status !== 0) throw new Error(r.stderr);
}

function tamano(ffmpeg, primerCuadro) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-i", primerCuadro], { encoding: "utf8" });
  const m = /, (\d{2,5})x(\d{2,5})/.exec(r.stderr ?? "");
  return m ? { w: +m[1], h: +m[2] } : { w: 16, h: 9 };
}

const contar = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".webp")).length : 0);
const mtime = (p) => (existsSync(p) ? statSync(p).mtimeMs : 0);

// 1) extraer cuadros de los videos nuevos o modificados
const ffmpeg = ffmpegPath();
if (existsSync(VIDEOS)) {
  for (const file of readdirSync(VIDEOS).sort()) {
    const { name, ext } = parse(file);
    if (![".mp4", ".mov", ".webm", ".mkv"].includes(ext.toLowerCase())) continue;
    const movil = name.endsWith(".movil");
    const id = movil ? name.slice(0, -".movil".length) : name;
    const variante = movil ? "movil" : "desktop";
    const destino = join(OUT_DIR, id, variante);
    const video = join(VIDEOS, file);
    if (!FORCE && contar(destino) > 0 && mtime(join(destino, "0001.webp")) >= mtime(video)) continue;
    if (!ffmpeg) {
      console.warn(`secuencias: falta ffmpeg-static, no se pudo procesar ${file} (npm install)`);
      continue;
    }
    process.stdout.write(`secuencias: extrayendo ${file} → ${id}/${variante} … `);
    extraer(ffmpeg, video, destino, VARIANTES[variante]);
    // si solo hay video 16:9, el celular usa una versión más liviana del mismo
    if (!movil && !existsSync(join(VIDEOS, `${id}.movil${ext}`))) {
      extraer(ffmpeg, video, join(OUT_DIR, id, "movil"), VARIANTES.movil);
    }
    console.log(`${contar(destino)} cuadros`);
  }
}

// 1b) fotos vivas: video liviano en bucle, mismo nombre que el id del producto
const VIVOS_IN = join(VIDEOS, "vivos");
const VIVOS_OUT = join(ROOT, "public", "vivos");
if (existsSync(VIVOS_IN)) {
  mkdirSync(VIVOS_OUT, { recursive: true });
  for (const file of readdirSync(VIVOS_IN).sort()) {
    const { name, ext } = parse(file);
    if (![".mp4", ".mov", ".webm", ".mkv"].includes(ext.toLowerCase())) continue;
    const destino = join(VIVOS_OUT, `${name}.mp4`);
    if (!FORCE && mtime(destino) >= mtime(join(VIVOS_IN, file))) continue;
    if (!ffmpeg) {
      console.warn(`secuencias: falta ffmpeg-static, no se pudo procesar vivos/${file}`);
      continue;
    }
    process.stdout.write(`secuencias: foto viva ${file} … `);
    const r = spawnSync(
      ffmpeg,
      [
        "-hide_banner", "-loglevel", "error", "-y", "-i", join(VIVOS_IN, file),
        "-an", "-vf", "scale=960:-2:flags=lanczos,fps=24",
        "-c:v", "libx264", "-profile:v", "high", "-crf", "27", "-preset", "slow",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart", destino,
      ],
      { encoding: "utf8" },
    );
    if (r.status !== 0) throw new Error(r.stderr);
    // portada = primer cuadro del video (mismo encuadre, así no "salta" al empezar a reproducirse)
    const portada = spawnSync(
      ffmpeg,
      ["-hide_banner", "-loglevel", "error", "-y", "-i", destino, "-frames:v", "1", "-c:v", "libwebp", "-quality", "80", join(VIVOS_OUT, `${name}.webp`)],
      { encoding: "utf8" },
    );
    if (portada.status !== 0) throw new Error(portada.stderr);
    console.log(`${Math.round(statSync(destino).size / 1024)} KB`);
  }
}

// 2) manifiesto a partir de lo que hay en public/secuencias (funciona aunque no estén los videos)
const secuencias = {};
if (existsSync(OUT_DIR)) {
  for (const id of readdirSync(OUT_DIR).sort()) {
    const s = {};
    for (const variante of Object.keys(VARIANTES)) {
      const dir = join(OUT_DIR, id, variante);
      const frames = contar(dir);
      if (!frames) continue;
      const { w, h } = ffmpeg ? tamano(ffmpeg, join(dir, "0001.webp")) : { w: 16, h: 9 };
      s[variante] = { base: `/secuencias/${id}/${variante}/`, frames, w, h };
    }
    if (s.desktop || s.movil) secuencias[id] = { desktop: s.desktop ?? s.movil, movil: s.movil ?? s.desktop };
  }
}

const vivos = {};
if (existsSync(VIVOS_OUT)) {
  for (const f of readdirSync(VIVOS_OUT).sort()) {
    const { name, ext } = parse(f);
    if (ext === ".mp4") vivos[name] = { video: `/vivos/${f}`, portada: `/vivos/${name}.webp` };
  }
}

writeFileSync(
  OUT_TS,
  `// ⚠️ Archivo generado por scripts/secuencias.mjs — no editar a mano.
// Secuencias de cuadros (videos de Google Flow) para animaciones con scroll.
export interface Variante { base: string; frames: number; w: number; h: number }
export interface Secuencia { desktop: Variante; movil: Variante }
export const SECUENCIAS: Record<string, Secuencia> = ${JSON.stringify(secuencias, null, 2)};
/** Fotos vivas: id del producto → video en bucle + portada (su primer cuadro). */
export const VIVOS: Record<string, { video: string; portada: string }> = ${JSON.stringify(vivos, null, 2)};
`,
);
console.log(`secuencias: ${Object.keys(secuencias).length} secuencia(s), ${Object.keys(vivos).length} foto(s) viva(s)`);
